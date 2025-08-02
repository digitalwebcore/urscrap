// app/api/posts/route.js
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
// import { authOptions } from '../auth/[...nextauth]/route'
import { createClient } from '@supabase/supabase-js'
import { options } from '../../auth/[...nextauth]/options'
import { getUserData } from '@/helpers/userHelper'

// Initialize Supabase client with service role key for admin operations
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function GET(request) {
  try {
    const session = await getServerSession(options)
    console.log(session, 'this is session')
    
    // Check if user is authenticated and is seller
    if (!session || session.user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // First, get the seller record using user_id to get the seller_id
    const { data: seller, error: sellerError } = await supabase
      .from('sellers')
      .select('id')
      .eq('user_id', session.user.id)
      .single()

    if (sellerError || !seller) {
      console.error('Error fetching seller:', sellerError)
      return NextResponse.json({ error: 'Seller not found' }, { status: 404 })
    }

    const sellerId = seller.id

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') // 'pending', 'approved', 'disapproved', or 'all'
    const page = parseInt(searchParams.get('page')) || 1
    const limit = parseInt(searchParams.get('limit')) || 10
    const offset = (page - 1) * limit

    // Now get the posts for this specific seller using the seller_id
    let postsQuery = supabase
      .from('posts')
      .select('*')
      .eq('seller_id', sellerId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Apply status filter
    if (status === 'pending') {
      postsQuery = postsQuery.is('is_approved', null)
    } else if (status === 'approved') {
      postsQuery = postsQuery.eq('is_approved', true)
    } else if (status === 'disapproved') {
      postsQuery = postsQuery.eq('is_approved', false)
    }

    // Get count query - Now using the correct seller_id
    let countQuery = supabase
      .from('posts')
      .select('*', { count: 'exact', head: true })
      .eq('seller_id', sellerId)

    // Apply the same status filter to count query
    if (status === 'pending') {
      countQuery = countQuery.is('is_approved', null)
    } else if (status === 'approved') {
      countQuery = countQuery.eq('is_approved', true)
    } else if (status === 'disapproved') {
      countQuery = countQuery.eq('is_approved', false)
    }

    // Execute both queries
    const [postsResult, countResult] = await Promise.all([
      postsQuery,
      countQuery
    ])

    if (postsResult.error) {
      throw postsResult.error
    }

    if (countResult.error) {
      throw countResult.error
    }

    const posts = postsResult.data

    // Get the current seller's information using the seller_id
    const { data: currentSeller, error: currentSellerError } = await supabase
      .from('sellers')
      .select(`
        id,
        seller_name,
        company_name,
        phone_number,
        users!sellers_user_id_fkey (
          email,
          name
        )
      `)
      .eq('id', sellerId)
      .single()

    let sellerInfo = null
    if (currentSellerError) {
      console.error('Error fetching current seller:', currentSellerError)
      // Fallback approach
      const { data: sellerOnly, error: sellerOnlyError } = await supabase
        .from('sellers')
        .select('id, seller_name, company_name, phone_number, user_id')
        .eq('id', sellerId)
        .single()

      if (!sellerOnlyError && sellerOnly) {
        // Get user email separately
        const { data: user, error: userError } = await supabase
          .from('users')
          .select('id, email, name')
          .eq('id', sellerOnly.user_id)
          .single()

        if (!userError && user) {
          sellerInfo = {
            ...sellerOnly,
            users: user
          }
        }
      }
    } else {
      sellerInfo = currentSeller
    }

    // Combine posts with seller information
    const postsWithSellers = posts.map(post => ({
      ...post,
      seller_name: sellerInfo?.seller_name || null,
      seller_email: sellerInfo?.users?.email || null,
      seller_company: sellerInfo?.company_name || null,
      seller_phone: sellerInfo?.phone_number || null
    }))

    const total = countResult.count || 0
    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      posts: postsWithSellers,
      pagination: {
        current: page,
        total: totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    })

  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}