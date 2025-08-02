// Example usage of the PostsPage component
'use client'
import React, { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import PostsPage from '@/components/PostsPage' // Adjust the path as needed

const PostsPageContainer = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const router = useRouter()

  const fetchPosts = useCallback(async (pageNum = 1, append = false) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/userside/posts?page=${pageNum}&limit=10`)
      const data = await response.json()
      console.log('Fetched posts:', data)

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch posts')
      }

      if (append) {
        setPosts(prev => [...prev, ...data.posts])
      } else {
        setPosts(data.posts)
      }

      setHasMore(data.hasMore)
      setPage(pageNum)
      setIsAuthenticated(data.isAuthenticated || false)
      setUserRole(data.userRole || null)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching posts:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPosts(1, false)
  }, [fetchPosts])

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      fetchPosts(page + 1, true)
    }
  }

  const handleDealWithUs = async (postId) => {
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/userside/deal-with-us', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ postId })
      })

      if (response.ok) {
        const data = await response.json()
        console.log('Deal with us response:', data)
        alert('Contacted to admin successfully. We will get back to you soon!')
        router.refresh()
      } else {
        const errorData = await response.json()
        console.error('Error response:', errorData)
        alert(errorData.error || 'Failed to contact admin. Please try again.')
      }
    } catch (error) {
      console.error('Network error:', error)
      alert('Network error. Please check your connection and try again.')
    }
  }

  const handleRetry = () => {
    fetchPosts(1, false)
  }

  return (
    <PostsPage
      posts={posts}
      loading={loading}
      error={error}
      isAuthenticated={isAuthenticated}
      userRole={userRole}
      hasMore={hasMore}
      onLoadMore={handleLoadMore}
      onDealWithUs={handleDealWithUs}
      onRetry={handleRetry}
      title="Material Marketplace"
      subtitle="Discover quality materials from verified sellers"
    />
  )
}

export default PostsPageContainer