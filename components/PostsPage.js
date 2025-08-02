'use client'
import React, { useState } from 'react'
import { MapPin, Package, Phone, MessageCircle, Truck, IndianRupee, Calendar, Handshake, Lock, Search, Filter, Check, ChevronLeft, ChevronRight } from 'lucide-react'

const PostsPage = ({ 
  posts = [], 
  loading = false, 
  error = null,
  isAuthenticated = false,
  userRole = null,
  hasMore = false,
  onLoadMore = null,
  onDealWithUs = null,
  onRetry = null,
  title = "Material Marketplace",
  subtitle = "Discover quality materials from verified sellers"
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [materialFilter, setMaterialFilter] = useState('all')
  const [imageIndexes, setImageIndexes] = useState({})

  const handleDealWithUs = async (postId) => {
    console.log(postId, 'this is post id');

    // Show confirmation dialog
    const isConfirmed = window.confirm('Are you sure, you want to deal with us?');

    // If user clicks "Cancel", exit early
    if (!isConfirmed) {
      console.log('User cancelled the deal request');
      return;
    }

    if (onDealWithUs) {
      await onDealWithUs(postId);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  const redirectToLogin = () => {
    window.location.href = '/auth/buyer/signin'
  }

  const handleImageNavigation = (postId, direction) => {
    const post = posts.find(p => p.id === postId)
    if (!post || !post.images || post.images.length <= 1) return

    const currentIndex = imageIndexes[postId] || 0
    let newIndex

    if (direction === 'next') {
      newIndex = (currentIndex + 1) % post.images.length
    } else {
      newIndex = currentIndex === 0 ? post.images.length - 1 : currentIndex - 1
    }

    setImageIndexes(prev => ({
      ...prev,
      [postId]: newIndex
    }))
  }

  // Filter posts based on search and material type
  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchTerm === '' ||
      post.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.material_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesMaterial = materialFilter === 'all' || post.material_type === materialFilter

    return matchesSearch && matchesMaterial
  })

  // Get unique material types for filter
  const materialTypes = [...new Set(posts.map(post => post.material_type))]

  if (error && posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold text-red-700 mb-2">Error Loading Posts</h2>
            <p className="text-red-600">{error}</p>
            {onRetry && (
              <button
                onClick={onRetry}
                className="mt-4 bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black px-6 py-2 rounded-lg hover:from-yellow-400 hover:to-[#eea62b] transition-colors font-bold"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {title.split(' ').map((word, index) => 
                  index === 1 ? (
                    <span key={index} className="bg-[#eea62b] text-black px-2 md:px-3 py-1 rounded-full inline-block ml-2">
                      {word}
                    </span>
                  ) : (
                    <span key={index}>{word} </span>
                  )
                )}
              </h1>
              <p className="text-gray-600 mt-2 text-sm md:text-base">{subtitle}</p>
            </div>
            {!isAuthenticated && (
              <div className="text-right">
                <p className="text-sm text-gray-600 flex items-center justify-end">
                  <Lock className="inline h-4 w-4 mr-1" />
                  Login to view contact details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by company, material, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#eea62b] focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2 w-full lg:w-auto">
              <Filter className="text-[#eea62b] flex-shrink-0" size={20} />
              <span className="font-medium text-gray-900 text-sm md:text-base">Material:</span>
              <select
                value={materialFilter}
                onChange={(e) => setMaterialFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#eea62b] focus:border-transparent flex-1 lg:flex-none"
              >
                <option value="all">All Materials</option>
                {materialTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        {loading && posts.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#eea62b]"></div>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No Posts Available</h3>
            <p className="text-gray-500 px-4">
              {searchTerm || materialFilter !== 'all'
                ? 'No posts match your current filter criteria.'
                : 'Check back later for new material listings.'
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredPosts.map((post) => {
              const currentImageIndex = imageIndexes[post.id] || 0
              const hasMultipleImages = post.images && post.images.length > 1
              
              return (
                <div
                  key={post.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Image Carousel */}
                  {post.images && post.images.length > 0 ? (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.images[currentImageIndex]}
                        alt={`${post.material_type} - Image ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover transition-opacity duration-300"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                      <div
                        className="hidden w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 items-center justify-center absolute top-0 left-0"
                      >
                        <Package className="h-16 w-16 text-gray-400" />
                      </div>
                      
                      {/* Material Type Badge */}
                      <div className="absolute top-3 right-3">
                        <span className="bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                          {post.material_type}
                        </span>
                      </div>

                      {/* Image Navigation */}
                      {hasMultipleImages && (
                        <>
                          <button
                            onClick={() => handleImageNavigation(post.id, 'prev')}
                            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1 rounded-full transition-all duration-200"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleImageNavigation(post.id, 'next')}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-1 rounded-full transition-all duration-200"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                          
                          {/* Image Indicators */}
                          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
                            {post.images.map((_, index) => (
                              <button
                                key={index}
                                onClick={() => setImageIndexes(prev => ({ ...prev, [post.id]: index }))}
                                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                                  index === currentImageIndex
                                    ? 'bg-white scale-125'
                                    : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}

                      {/* Image Count Badge */}
                      {hasMultipleImages && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs">
                            {currentImageIndex + 1}/{post.images.length}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <Package className="h-16 w-16 text-gray-400" />
                    </div>
                  )}

                  {/* Post Content */}
                  <div className="p-4 md:p-6">
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">{post.company_name}</h3>
                      <div className="flex items-center text-gray-600 text-sm">
                        <MapPin className="h-4 w-4 mr-1 text-[#eea62b] flex-shrink-0" />
                        <span className="truncate">{post.location}</span>
                      </div>
                    </div>

                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">{post.description}</p>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center text-gray-700 text-sm mb-1">
                          <Package className="h-4 w-4 mr-1 text-[#eea62b]" />
                          <span className="font-medium">Material</span>
                        </div>
                        <p className="text-gray-900 font-semibold text-xs md:text-sm truncate">{post.material_type}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center text-gray-700 text-sm mb-1">
                          <span className="font-medium">Quantity</span>
                        </div>
                        <p className="text-gray-900 font-semibold text-xs md:text-sm">
                          {post.quantityValue && post.quantityUnit ? 
                            `${post.quantityValue} ${post.quantityUnit}` : 
                            'N/A'
                          }
                        </p>
                      </div>
                    </div>

                    <div className="mb-4 flex justify-between items-center">
                      <div className="flex items-center text-green-600">
                        <IndianRupee className="h-5 w-5 mr-1" />
                        <span className="text-lg md:text-xl font-bold">{formatPrice(post.price)}</span>
                      </div>
                      {post.gst_included && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          GST Included
                        </span>
                      )}
                    </div>

                    {post.delivery_available && (
                      <div className="mb-4">
                        <div className="flex items-center text-blue-600 bg-blue-50 rounded-lg px-3 py-2">
                          <Truck className="h-4 w-4 mr-2" />
                          <span className="text-sm font-medium">Delivery Available</span>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                      <button
                        onClick={() => {
                          isAuthenticated
                            ? window.location.href = `tel:${post.contact_number}`
                            : redirectToLogin()
                        }}
                        className={`flex items-center justify-center ${isAuthenticated ? 'bg-gradient-to-r from-[#eea62b] to-yellow-400 hover:from-yellow-400 hover:to-[#eea62b] text-black' : 'bg-gray-400'
                          } px-3 py-2 rounded-lg transition-colors text-sm font-medium relative font-bold`}
                      >
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                        {!isAuthenticated && <Lock className="h-3 w-3 absolute -top-1 -right-1 bg-gray-600 rounded-full p-0.5" />}
                      </button>

                      <button
                        onClick={() => {
                          isAuthenticated
                            ? window.open(`https://wa.me/${post.whatsapp_number?.replace(/[^\d]/g, '')}`, '_blank')
                            : redirectToLogin()
                        }}
                        className={`flex items-center justify-center ${isAuthenticated ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400'
                          } text-white px-3 py-2 rounded-lg transition-colors text-sm font-medium relative`}
                      >
                        <MessageCircle className="h-4 w-4 mr-1" />
                        WhatsApp
                        {!isAuthenticated && <Lock className="h-3 w-3 absolute -top-1 -right-1 bg-gray-600 rounded-full p-0.5" />}
                      </button>

                      <button
                        onClick={() => {
                          if (!isAuthenticated) {
                            redirectToLogin()
                          } else if (!post.deal_with_us) {
                            handleDealWithUs(post.id)
                          }
                        }}
                        disabled={post.deal_with_us && isAuthenticated}
                        className={`flex items-center justify-center ${!isAuthenticated
                            ? 'bg-gray-400 cursor-pointer'
                            : post.deal_with_us
                              ? 'bg-green-600 cursor-not-allowed opacity-75'
                              : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                          } text-white px-3 py-2 rounded-lg transition-colors text-sm font-medium relative`}
                      >
                        <Handshake className="h-4 w-4 mr-1" />
                        <span className="hidden sm:inline">
                          {!isAuthenticated
                            ? 'Deal With US'
                            : post.deal_with_us
                              ? 'Already Dealing'
                              : 'Deal With US'
                          }
                        </span>
                        <span className="sm:hidden">Deal</span>
                        {!isAuthenticated && (
                          <Lock className="h-3 w-3 absolute -top-1 -right-1 bg-gray-600 rounded-full p-0.5" />
                        )}
                        {post.deal_with_us && isAuthenticated && (
                          <Check className="h-3 w-3 absolute -top-1 -right-1 bg-green-700 rounded-full p-0.5" />
                        )}
                      </button>
                    </div>

                    {!isAuthenticated && (
                      <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-amber-800 text-xs text-center">
                          <Lock className="inline h-3 w-3 mr-1" />
                          Login to contact seller and make deals
                        </p>
                      </div>
                    )}

                    <div className="flex items-center text-gray-500 text-xs pt-3 border-t border-gray-100">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>Posted on {formatDate(post.created_at)}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Load More Button */}
        {hasMore && filteredPosts.length > 0 && onLoadMore && (
          <div className="text-center mt-8">
            <button
              onClick={onLoadMore}
              disabled={loading}
              className="bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black px-6 md:px-8 py-3 rounded-lg hover:from-yellow-400 hover:to-[#eea62b] disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-colors font-bold w-full sm:w-auto"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                  Loading...
                </div>
              ) : (
                'Load More Posts'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default PostsPage