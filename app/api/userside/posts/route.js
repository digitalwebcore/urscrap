// app/api/userside/posts/route.js
import { createClient } from '@supabase/supabase-js'
import { getUserData, getUserId } from '@/helpers/userHelper'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = (page - 1) * limit

    console.log('API Request - Page:', page, 'Limit:', limit, 'Offset:', offset)

    // Check if user is authenticated
    let isAuthenticated = false
    let userRole = null
    let userId = null

    try {
      const userIdResult = await getUserId()
      console.log('getUserId result:', userIdResult)
      
      // Fix: Check if getUserId returns an error object
      if (userIdResult && !userIdResult.msg && !userIdResult.error) {
        userId = userIdResult
        const userData = await getUserData(userId)
        console.log('getUserData result:', userData)
        
        if (userData && userData.user) {
          isAuthenticated = true
          userRole = userData.user.role
          console.log('User authenticated:', { userId, userRole })
        }
      }
    } catch (error) {
      console.log('Authentication check failed:', error.message)
    }

    // Fix: Specify which foreign key relationship to use
    let selectFields = `
      *,
      sellers!posts_seller_id_fkey(
        seller_name,
        company_name
      )
    `

    // If user is not authenticated, exclude sensitive contact information
    if (!isAuthenticated) {
      selectFields = `
        id,
        material_type,
        quantityValue,
        quantityUnit,
        price,
        gst_included,
        description,
        location,
        delivery_available,
        images,
        created_at,
        is_approved,
        company_name,
        sellers!posts_seller_id_fkey(
          seller_name
        )
      `
    }

    console.log('Executing query with fields:', selectFields)

    // Fix: Added error handling and logging for the database query
    const { data: posts, error, count } = await supabase
      .from('posts')
      .select(selectFields, { count: 'exact' })
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    console.log('Query result:', {
      postsCount: posts?.length,
      totalCount: count,
      error: error?.message
    })

    if (error) {
      console.error('Supabase query error:', error)
      return Response.json({
        error: 'Failed to fetch posts',
        details: error.message,
        code: error.code
      }, { status: 500 })
    }

    // Process posts data
    let processedPosts = posts || []

    // If user is authenticated, check deal_with_us status for each post
    if (isAuthenticated && userId && processedPosts.length > 0) {
      const postIds = processedPosts.map(post => post.id)
      
      // Query deal_with_us table to check which posts the user has deals with
      const { data: dealWithUsData, error: dealError } = await supabase
        .from('deal_with_us')
        .select('post_id')
        .eq('user_id', userId)
        .in('post_id', postIds)

      if (dealError) {
        console.error('Error fetching deal_with_us data:', dealError)
      } else {
        // Create a Set of post IDs that the user has deals with for O(1) lookup
        const dealPostIds = new Set(dealWithUsData?.map(deal => deal.post_id) || [])
        
        // Add deal_with_us field to each post
        processedPosts = processedPosts.map(post => ({
          ...post,
          deal_with_us: dealPostIds.has(post.id)
        }))
      }
    } else {
      // If user is not authenticated, add deal_with_us: false to all posts
      processedPosts = processedPosts.map(post => ({
        ...post,
        deal_with_us: false
      }))
    }

    // Fix: More robust contact info removal for unauthenticated users
    if (!isAuthenticated) {
      processedPosts = processedPosts.map(post => {
        const { contact_number, whatsapp_number, ...safePost } = post
        return safePost
      })
    }

    const totalCount = count ?? 0
    const hasMore = offset + limit < totalCount

    console.log('Response data:', {
      postsCount: processedPosts.length,
      hasMore,
      total: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      isAuthenticated,
      userRole
    })

    return Response.json({
      posts: processedPosts,
      hasMore,
      total: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      isAuthenticated,
      userRole
    })

  } catch (error) {
    console.error('API Error:', error)
    return Response.json({
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 })
  }
}