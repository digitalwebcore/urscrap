import { getUserData, getUserId } from "@/helpers/userHelper";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(request) {
  try {
    const { postId } = await request.json();
    
    // Validate postId
    if (!postId) {
      return new Response(
        JSON.stringify({ error: 'Post ID is required' }), 
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Get and validate user
    const userId = await getUserId();
    if (!userId) {
      return new Response(
        JSON.stringify({ error: 'User not authenticated' }), 
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const userData = await getUserData(userId);
    console.log(userData,'this is user data in deal-with-us api');
    if (userData.user.role === 'admin') {
      return new Response(
        JSON.stringify({ error: 'Admins cannot deal with posts' }), 
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Optional: Verify post exists
    const { data: postExists, error: postError } = await supabaseAdmin
      .from('posts') // Adjust table name as needed
      .select('id')
      .eq('id', postId)
      .single();

    if (postError || !postExists) {
      return new Response(
        JSON.stringify({ error: 'Post not found' }), 
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check if user already dealt with this post
    const { data: existingDeal, error: dealCheckError } = await supabaseAdmin
      .from('deal_with_us')
      .select('*')
      .eq('user_id', userId)
      .eq('post_id', postId)
      .single();

    if (dealCheckError && dealCheckError.code !== 'PGRST116') {
      console.error('Error checking existing deal:', dealCheckError);
      return new Response(
        JSON.stringify({ error: 'Failed to check existing deal' }), 
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (existingDeal) {
      return new Response(
        JSON.stringify({ error: 'You have already dealt with this post' }), 
        { status: 409, headers: { 'Content-Type': 'application/json' } } // 409 Conflict is more appropriate
      );
    }

    // Insert new deal record
    const { data: newDeal, error: insertError } = await supabaseAdmin
      .from('deal_with_us')
      .insert([{ 
        user_id: userId, 
        post_id: postId,
        created_at: new Date().toISOString() // Optional: explicit timestamp
      }])
      .select()
      .single();

    if (insertError) {
      console.error('Error inserting deal:', insertError);
      return new Response(
        JSON.stringify({ error: 'Failed to process deal request' }), 
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    console.log('Deal created for post ID:', postId, 'by user:', userId);
    
    return new Response(
      JSON.stringify({ 
        message: 'Deal request processed successfully',
        dealId: newDeal.id // Return the created deal ID
      }), 
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Unexpected error in deal-with-us API:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function GET() {
  try {
    const userId = await getUserId();
    const userData = await getUserData(userId);
    console.log(userData, 'this is user data in deal-with-us api GET');
    
    if (!userId || userData.user.role !== 'admin') {
      return new Response(
        JSON.stringify({ error: 'User not authenticated' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Fetch deals for the authenticated user with related data
    const { data: deals, error } = await supabaseAdmin
      .from('deal_with_us')
      .select(`
        *,
        posts (
          id,
          seller_id,
          company_name,
          location,
          description,
          material_type,
          quantityUnit,
          quantityValue,
          images,
          delivery_available,
          contact_number,
          whatsapp_number,
          price,
          gst_included,
          is_approved,
          created_at
        ),
        users (
          id,
          name,
          email,
          role,
          created_at
        )
      `)

    if (error) {
      console.error('Error fetching deals:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to fetch deals' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Process each deal to add buyer/seller specific data
    const processedDeals = await Promise.all(
      deals.map(async (deal) => {
        let additionalData = null;
        
        if (deal.users.role === "buyer") {
          const { data: buyerData, error: buyerError } = await supabaseAdmin
            .from('buyers')
            .select('*')
            .eq('user_id', deal.user_id)
            .single();
          
          if (buyerError) {
            console.error('Error fetching buyer data:', buyerError);
          } else {
            additionalData = { buyer: buyerData };
          }
        }
        
        if (deal.users.role === "seller") {
          const { data: sellerData, error: sellerError } = await supabaseAdmin
            .from('sellers')
            .select('*')
            .eq('user_id', deal.user_id)
            .single();
          
          if (sellerError) {
            console.error('Error fetching seller data:', sellerError);
          } else {
            additionalData = { seller: sellerData };
          }
        }

        return {
          ...deal,
          ...additionalData
        };
      })
    );

    return new Response(
      JSON.stringify({
        deals: processedDeals,
        count: processedDeals.length
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
    
  } catch (error) {
    console.error('Unexpected error in deal-with-us API:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}