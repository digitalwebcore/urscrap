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
    // const userData = await getUserData();
    // console.log(userData,'thsi is user data')
    console.log(session,'this is session')
    
    // Check if user is authenticated and is admin
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') // 'pending', 'approved', 'disapproved', or 'all'
    const page = parseInt(searchParams.get('page')) || 1
    const limit = parseInt(searchParams.get('limit')) || 10
    const offset = (page - 1) * limit

    // First, get the posts
    let postsQuery = supabase
      .from('posts')
      .select('*')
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

    // Get count query
    let countQuery = supabase
      .from('posts')
      .select('*', { count: 'exact', head: true })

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

    // Get seller and user information for each post
    const posts = postsResult.data
    const sellerIds = [...new Set(posts.map(post => post.seller_id))]
    
    let sellersWithUsers = []
    if (sellerIds.length > 0) {
      const { data: sellers, error: sellersError } = await supabase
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
        .in('id', sellerIds)

      if (sellersError) {
        console.error('Error fetching sellers:', sellersError)
        // If join fails due to duplicate foreign key, try manual approach
        const { data: sellersOnly, error: sellersOnlyError } = await supabase
          .from('sellers')
          .select('id, seller_name, company_name, phone_number, user_id')
          .in('id', sellerIds)

        if (sellersOnlyError) {
          console.error('Error fetching sellers (fallback):', sellersOnlyError)
        } else {
          // Get user emails separately
          const userIds = [...new Set(sellersOnly.map(seller => seller.user_id))]
          const { data: users, error: usersError } = await supabase
            .from('users')
            .select('id, email, name')
            .in('id', userIds)

          if (!usersError) {
            const usersMap = users.reduce((acc, user) => {
              acc[user.id] = user
              return acc
            }, {})

            sellersWithUsers = sellersOnly.map(seller => ({
              ...seller,
              users: usersMap[seller.user_id] || null
            }))
          }
        }
      } else {
        sellersWithUsers = sellers
      }
    }

    // Create a map of sellers for quick lookup
    const sellersMap = sellersWithUsers.reduce((acc, seller) => {
      acc[seller.id] = seller
      return acc
    }, {})

    // Combine posts with seller information
    const postsWithSellers = posts.map(post => ({
      ...post,
      seller_name: sellersMap[post.seller_id]?.seller_name || null,
      seller_email: sellersMap[post.seller_id]?.users?.email || null,
      seller_company: sellersMap[post.seller_id]?.company_name || null,
      seller_phone: sellersMap[post.seller_id]?.phone_number || null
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