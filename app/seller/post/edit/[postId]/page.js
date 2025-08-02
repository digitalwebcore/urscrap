'use client'
import PostForm from '@/components/PostForm'
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react'

const EditPostPage = ({ params }) => {
  const [postId, setPostId] = useState(null)
  const [post, setPost] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [error, setError] = useState(null)
  const [fetchError, setFetchError] = useState(null)
  const router = useRouter()

  // Extract postId from params
  useEffect(() => {
    const extractPostId = async () => {
      try {
        const resolvedParams = await params
        setPostId(resolvedParams.postId)
      } catch (err) {
        setFetchError('Invalid post ID')
        setIsFetching(false)
      }
    }
    extractPostId()
  }, [params])

  // Fetch post data when postId is available
  useEffect(() => {
    const fetchPost = async () => {
      if (!postId) return

      try {
        setIsFetching(true)
        setFetchError(null)
        
        const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/posts/${postId}`)
        
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Post not found')
          }
          throw new Error('Failed to fetch post data')
        }
        
        const postData = await response.json()
        console.log(postData)
        setPost(postData)
      } catch (err) {
        setFetchError(err.message)
      } finally {
        setIsFetching(false)
      }
    }

    fetchPost()
  }, [postId])

  const handleUpdatePost = async (formData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/posts/${postId}`, {
        method: 'PUT', // or PATCH depending on your API
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update post')
      }

      // Redirect to dashboard or post detail page
      router.push('/seller/post')
      
      // Optional: Show success message
      // You could also redirect to the post detail page:
      // router.push(`/posts/${postId}`)
      
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.back()
  }

  // Loading state while fetching post data
  if (isFetching) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center'>
        <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center">
          <Loader2 className="w-12 h-12 text-[#eea62b] animate-spin mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Loading Post Data</h2>
          <p className="text-gray-600">Please wait while we fetch the post details...</p>
        </div>
      </div>
    )
  }

  // Error state if post fetch failed
  if (fetchError) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6'>
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <div className="mb-6">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-md border border-gray-200 hover:bg-gray-50 hover:shadow-lg transition-all duration-200 text-gray-700 font-medium"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </button>
          </div>

          {/* Error Display */}
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl p-8 max-w-md">
              <div className="flex flex-col items-center text-center">
                <AlertCircle className="w-16 h-16 text-red-600 mb-4" />
                <h3 className="text-red-800 font-bold text-xl mb-2">Error Loading Post</h3>
                <p className="text-red-700 font-medium mb-4">{fetchError}</p>
                <button
                  onClick={() => router.push('/seller/post')}
                  className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6'>
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-md border border-gray-200 hover:bg-gray-50 hover:shadow-lg transition-all duration-200 text-gray-700 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-8 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl p-6">
            <div className="flex items-center">
              <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
              <div>
                <h3 className="text-red-800 font-bold text-lg">Error</h3>
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="flex justify-center">
          <PostForm 
            post={post}
            onSubmit={handleUpdatePost} 
            onCancel={handleCancel}
            isLoading={isLoading} 
          />
        </div>
      </div>
    </div>
  )
}

export default EditPostPage