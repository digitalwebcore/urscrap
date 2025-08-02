// app/api/posts/[id]/approve/route.js
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { getUserData, getUserId } from '@/helpers/userHelper'

// Initialize Supabase client with service role key for admin operations
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function PATCH(request, { params }) {
  try {
    // const session = await getServerSession(authOptions)
    const userId = await getUserId()
    const session = await getUserData(userId)
    console.log(session,'thsi is session')
    
    // Check if user is authenticated and is admin
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    const body = await request.json()
    const { approved } = body // true for approve, false for disapprove

    if (typeof approved !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid approval status' },
        { status: 400 }
      )
    }

    // Update the post approval status
    const { data, error } = await supabase
      .from('posts')
      .update({ 
        is_approved: approved,
        // updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Post not found' },
          { status: 404 }
        )
      }
      throw error
    }

    return NextResponse.json({
      message: `Post ${approved ? 'approved' : 'disapproved'} successfully`,
      post: data
    })

  } catch (error) {
    console.error('Error updating post approval:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Optional: DELETE route to permanently delete posts
export async function DELETE(request, { params }) {
  try {
    // const session = await getServerSession(authOptions)
    const session = await getUserData()

    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params

    const { data, error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)
      .select()
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Post not found' },
          { status: 404 }
        )
      }
      throw error
    }

    return NextResponse.json({
      message: 'Post deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting post:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}