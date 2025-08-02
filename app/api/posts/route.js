import { getUserId } from '@/helpers/userHelper'
import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
// import { auth } from '@/auth' // Adjust path to your NextAuth config

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role key for server-side operations
)

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const approved = searchParams.get('approved')
    const sellerId = searchParams.get('seller_id')

    let query = supabase
      .from('posts')
      .select(`
        *,
        sellers (
          company_name,
          contact_person
        )
      `)
      .order('created_at', { ascending: false })

    // Filter by approval status if specified
    if (approved !== null) {
      query = query.eq('is_approved', approved === 'true')
    }

    // Filter by seller if specified
    if (sellerId) {
      query = query.eq('seller_id', sellerId)
    }

    // Pagination
    const from = (page - 1) * limit
    const to = from + limit - 1
    query = query.range(from, to)

    const { data, error, count } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      data,
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil((count || 0) / limit)
      }
    })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    // Get session using NextAuth
    // const session = await auth()
    const userId = await getUserId()
    console.log(userId, "user id in post route");
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    

    const body = await request.json()

    console.log(body, "body in post route");

    // Check if user is a seller using NextAuth user info
    // You can use session.user.id or session.user.email depending on your setup
    const { data: seller, error: sellerError } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', userId) // or use session.user.email if that's your key
      .single()

    if (sellerError || !seller) {
      return NextResponse.json({ error: 'Seller not found' }, { status: 403 })
    }

    const postData = {
      ...body,
      seller_id: seller.id,
      is_approved: false // Always false for new posts
    }

    const { data, error } = await supabase
      .from('posts')
      .insert([postData])
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}