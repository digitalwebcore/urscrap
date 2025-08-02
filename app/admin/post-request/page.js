'use client'

import React, { useState, useEffect } from 'react'
import { Check, X, Eye, Trash2, Filter, ChevronLeft, ChevronRight, Image, ExternalLink } from 'lucide-react'

const PostsPage = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({})
  const [processingId, setProcessingId] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    fetchPosts()
  }, [filter, currentPage])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/posts?status=${filter}&page=${currentPage}&limit=10`)
      const data = await response.json()
      console.log(data,'this is data')
      
      if (response.ok) {
        setPosts(data.posts)
        setPagination(data.pagination)
      } else {
        console.error('Error fetching posts:', data.error)
      }
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApproval = async (postId, approved) => {
    setProcessingId(postId)
    try {
      const response = await fetch(`/api/admin/posts/${postId}/approve`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ approved }),
      })

      const data = await response.json()

      if (response.ok) {
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post.id === postId 
              ? { ...post, is_approved: approved }
              : post
          )
        )
      } else {
        console.error('Error updating post:', data.error)
        alert('Error updating post approval status')
      }
    } catch (error) {
      console.error('Error updating post:', error)
      alert('Error updating post approval status')
    } finally {
      setProcessingId(null)
    }
  }

  const handleDelete = async (postId) => {
    if (!confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return
    }

    setProcessingId(postId)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/posts/${postId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setPosts(prevPosts => prevPosts.filter(post => post.id !== postId))
      } else {
        const data = await response.json()
        console.error('Error deleting post:', data.error)
        alert('Error deleting post')
      }
    } catch (error) {
      console.error('Error deleting post:', error)
      alert('Error deleting post')
    } finally {
      setProcessingId(null)
    }
  }

  const getStatusBadge = (isApproved) => {
    if (isApproved === null) {
      return <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">Pending</span>
    } else if (isApproved) {
      return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Approved</span>
    } else {
      return <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">Disapproved</span>
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl)
  }

  const closeImageModal = () => {
    setSelectedImage(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Posts Management</h1>
          <p className="text-[#eea62b]">Review and manage scrap material posts from sellers</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-purple-100">
          <div className="flex items-center gap-4">
            <Filter className="text-[#eea62b]" size={20} />
            <span className="font-medium text-purple-900">Filter by status:</span>
            <div className="flex gap-2">
              {[
                { value: 'all', label: 'All Posts' },
                { value: 'pending', label: 'Pending' },
                { value: 'approved', label: 'Approved' },
                { value: 'disapproved', label: 'Disapproved' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setFilter(option.value)
                    setCurrentPage(1)
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === option.value
                      ? 'bg-[#eea62b] text-black shadow-lg'
                      : 'bg-yellow-100 text-gray-700 hover:bg-yellow-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#eea62b]"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Eye size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-500">No posts match your current filter criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md border border-yellow-100 overflow-hidden hover:shadow-lg transition-shadow">
                {/* Post Header */}
                <div className="p-4 bg-yellow-50 border-b border-yellow-100">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg">{post.company_name}</h3>
                    {getStatusBadge(post.is_approved)}
                  </div>
                  <p className="text-sm text-gray-600">{post.location}</p>
                </div>

                {/* Images Section */}
                {post.images && post.images.length > 0 && (
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Image size={16} className="text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">Images ({post.images.length})</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {post.images.slice(0, 6).map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image}
                            alt={`${post.material_type} ${index + 1}`}
                            className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                            onClick={() => openImageModal(image)}
                          />
                          {index === 5 && post.images.length > 6 && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                              <span className="text-white text-sm font-medium">+{post.images.length - 6}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Post Content */}
                <div className="p-4">
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium text-gray-700">Material:</span>
                      <span className="ml-2 text-gray-900">{post.material_type}</span>
                    </div>
                    
                    <div>
                      <span className="font-medium text-gray-700">Quantity:</span>
                      <span className="ml-2 text-gray-900">{post.quantityValue + " " + post.quantityUnit}</span>
                    </div>
                    
                    <div>
                      <span className="font-medium text-gray-700">Price:</span>
                      <span className="ml-2 text-gray-900 font-semibold">{formatPrice(post.price)}</span>
                      {post.gst_included && (
                        <span className="ml-1 text-xs text-green-600">(GST incl.)</span>
                      )}
                    </div>

                    <div>
                      <span className="font-medium text-gray-700">Contact:</span>
                      <span className="ml-2 text-gray-900">{post.contact_number}</span>
                    </div>

                    {post.whatsapp_number && (
                      <div>
                        <span className="font-medium text-gray-700">WhatsApp:</span>
                        <span className="ml-2 text-gray-900">{post.whatsapp_number}</span>
                      </div>
                    )}

                    <div>
                      <span className="font-medium text-gray-700">Delivery:</span>
                      <span className={`ml-2 ${post.delivery_available ? 'text-green-600' : 'text-red-600'}`}>
                        {post.delivery_available ? 'Available' : 'Not Available'}
                      </span>
                    </div>

                    <div>
                      <span className="font-medium text-gray-700">Description:</span>
                      <p className="mt-1 text-gray-900 text-sm line-clamp-3">{post.description}</p>
                    </div>

                    <div className="text-xs text-gray-500">
                      Posted: {formatDate(post.created_at)}
                    </div>

                    {post.seller_name && (
                      <div className="text-xs text-gray-500">
                        Seller: {post.seller_name} ({post.seller_email})
                        {post.seller_company && <div>Company: {post.seller_company}</div>}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 bg-gray-50 border-t">
                  <div className="flex gap-2">
                    {post.is_approved === null && (
                      <>
                        <button
                          onClick={() => handleApproval(post.id, true)}
                          disabled={processingId === post.id}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Check size={16} />
                          Approve
                        </button>
                        <button
                          onClick={() => handleApproval(post.id, false)}
                          disabled={processingId === post.id}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <X size={16} />
                          Disapprove
                        </button>
                      </>
                    )}
                    
                    {post.is_approved === true && (
                      <button
                        onClick={() => handleApproval(post.id, false)}
                        disabled={processingId === post.id}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <X size={16} />
                        Disapprove
                      </button>
                    )}

                    {post.is_approved === false && (
                      <button
                        onClick={() => handleApproval(post.id, true)}
                        disabled={processingId === post.id}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Check size={16} />
                        Approve
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(post.id)}
                      disabled={processingId === post.id}
                      className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.total > 1 && (
          <div className="mt-8 flex justify-center items-center gap-4">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={!pagination.hasPrev}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-yellow-200 rounded-lg hover:bg-yellow-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            
            <span className="px-4 py-2 bg-[#eea62b] text-black rounded-lg font-medium">
              Page {pagination.current} of {pagination.total}
            </span>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, pagination.total))}
              disabled={!pagination.hasNext}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-yellow-200 rounded-lg hover:bg-yellow-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4" onClick={closeImageModal}>
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeImageModal}
                className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              >
                <X size={24} />
              </button>
              <img
                src={selectedImage}
                alt="Full size view"
                className="max-w-full max-h-full object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <a
                href={selectedImage}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-white text-black px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={16} />
                Open Original
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PostsPage