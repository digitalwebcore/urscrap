import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { getUserData, getUserId } from '@/helpers/userHelper'

// Initialize Supabase client with service role key
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function GET(request, { params }) {
  try {
    const { id } = await params
    console.log('GET - Post ID:', id)

    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        sellers (
          company_name
        )
      `)
      .eq('id', id)
      .single()

    if (error) {
      console.log('GET - Query error:', error)
      return NextResponse.json({ error: error.message }, { status: 404 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.log('GET - Catch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const body = await request.json()
    console.log('PUT - Post ID:', id)

    // Get current user using NextAuth
    const userId = await getUserId()
    const session = await getUserData(userId)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // First, check if the post exists
    const { data: post, error: postError } = await supabase
      .from('posts')
      .select('id, seller_id')
      .eq('id', id)
      .single()

    if (postError || !post) {
      console.log('PUT - Post query error:', postError)
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    console.log('PUT - Found post:', post)

    // Check if user is admin
    const isAdmin = session.user.role === 'admin'
    
    if (isAdmin) {
      // Admin can update any post
      const { data, error: updateError } = await supabase
        .from('posts')
        .update(body)
        .eq('id', id)
        .select()
        .single()

      if (updateError) {
        console.log('PUT - Update error:', updateError)
        return NextResponse.json({ error: updateError.message }, { status: 400 })
      }

      return NextResponse.json(data)
    }

    // For non-admin users, check ownership
    const { data: seller, error: sellerError } = await supabase
      .from('sellers')
      .select('user_id')
      .eq('id', post.seller_id)
      .single()

    if (sellerError || !seller) {
      console.log('PUT - Seller query error:', sellerError)
      return NextResponse.json({ error: 'Seller not found' }, { status: 404 })
    }

    const isOwner = seller.user_id === session.user.id

    if (!isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // If seller is updating, reset approval status
    let updateData = { ...body }
    updateData.is_approved = false

    const { data, error: updateError } = await supabase
      .from('posts')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (updateError) {
      console.log('PUT - Update error:', updateError)
      return NextResponse.json({ error: updateError.message }, { status: 400 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.log('PUT - Catch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params
    console.log('DELETE - Post ID:', id)

    // Get current user using NextAuth
    const userId = await getUserId()
    const session = await getUserData(userId)
    console.log('DELETE - Session:', session)
    console.log('DELETE - Session User ID:', session?.user?.id)
    console.log('DELETE - Session User ID type:', typeof session?.user?.id)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // First, check if the post exists
    const { data: post, error: postError } = await supabase
      .from('posts')
      .select('id, seller_id')
      .eq('id', id)
      .single()

    if (postError || !post) {
      console.log('DELETE - Post query error:', postError)
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    console.log('DELETE - Found post:', post)
    console.log('DELETE - Post seller_id:', post.seller_id)
    console.log('DELETE - Post seller_id type:', typeof post.seller_id)

    // Check if user is admin
    const isAdmin = session.user.role === 'admin'
    console.log('DELETE - Is admin:', isAdmin)
    
    if (isAdmin) {
      // Admin can delete any post
      const { error: deleteError } = await supabase
        .from('posts')
        .delete()
        .eq('id', id)

      if (deleteError) {
        console.log('DELETE - Delete error:', deleteError)
        return NextResponse.json({ error: deleteError.message }, { status: 400 })
      }

      return NextResponse.json({ message: 'Post deleted successfully' })
    }

    // For non-admin users, check ownership
    const { data: seller, error: sellerError } = await supabase
      .from('sellers')
      .select('user_id, id')
      .eq('id', post.seller_id)
      .single()

    if (sellerError || !seller) {
      console.log('DELETE - Seller query error:', sellerError)
      return NextResponse.json({ error: 'Seller not found' }, { status: 404 })
    }

    console.log('DELETE - Found seller:', seller)
    console.log('DELETE - Seller user_id:', seller.user_id)
    console.log('DELETE - Seller user_id type:', typeof seller.user_id)

    // Add explicit comparison logging
    console.log('DELETE - Comparing IDs:')
    console.log('  Session user ID:', session.user.id)
    console.log('  Seller user ID:', seller.user_id)
    console.log('  Are they equal (===):', seller.user_id === session.user.id)
    console.log('  Are they equal (==):', seller.user_id == session.user.id)
    console.log('  Trimmed comparison:', seller.user_id?.trim() === session.user.id?.trim())

    const isOwner = seller.user_id === session.user.id
    console.log('DELETE - Is owner:', isOwner)

    if (!isOwner) {
      console.log('DELETE - Access denied - user is not the owner')
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Delete the post
    const { error: deleteError } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.log('DELETE - Delete error:', deleteError)
      return NextResponse.json({ error: deleteError.message }, { status: 400 })
    }

    return NextResponse.json({ message: 'Post deleted successfully' })

  } catch (error) {
    console.log('DELETE - Catch error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}