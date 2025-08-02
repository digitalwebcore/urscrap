import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role key for server-side operations
);

export async function GET(request) {
  try {
    // Extract search params if needed
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const limit = parseInt(searchParams.get('limit')) || 50;
    const offset = parseInt(searchParams.get('offset')) || 0;

    // Build the query with explicit relationship specification
    let query = supabase
      .from('sellers')
      .select(`
        id,
        user_id,
        company_name,
        seller_name,
        address,
        gst_number,
        phone_number,
        whatsapp_number,
        scrap_category,
        is_approved,
        membership_paid,
        membership_plan,
        membership_duration,
        orderId,
        paymentId,
        gst_certificate_url,
        created_at,
        users!sellers_user_id_fkey (
          email,
          name
        )
      `)
      .eq('is_approved', false)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    // Add search functionality if search term is provided
    if (search) {
      query = query.or(`seller_name.ilike.%${search}%,company_name.ilike.%${search}%,phone_number.ilike.%${search}%`);
    }

    const { data: sellers, error, count } = await query;

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch sellers', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: sellers,
      count: sellers?.length || 0,
      total: count
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}

// Optional: Add POST method for bulk operations
export async function POST(request) {
  try {
    const body = await request.json();
    const { action, seller_ids } = body;

    if (!action || !seller_ids || !Array.isArray(seller_ids)) {
      return NextResponse.json(
        { error: 'Invalid request body. Expected action and seller_ids array.' },
        { status: 400 }
      );
    }

    let updateData = {};
    
    switch (action) {
      case 'approve':
        updateData = { is_approved: true };
        break;
      case 'reject':
        // You might want to add a 'rejected' status or delete the record
        // For now, we'll just mark as not approved (which they already are)
        updateData = { is_approved: false };
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid action. Use "approve" or "reject".' },
          { status: 400 }
        );
    }

    const { data, error } = await supabase
      .from('sellers')
      .update(updateData)
      .in('id', seller_ids)
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to update sellers', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Successfully ${action}d ${data.length} seller(s)`,
      data
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}