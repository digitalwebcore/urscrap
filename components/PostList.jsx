import React, { useState, useEffect } from 'react';
import { Edit2, Trash2, Eye, CheckCircle, XCircle, MapPin, Phone, MessageCircle, Package, Clock, DollarSign, Search, Filter } from 'lucide-react';

const PostsList = ({ userRole = 'seller', sellerId = null }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    approved: userRole === 'seller' ? null : 'false', // Admin sees pending by default
    material_type: '',
    search: ''
  });

  useEffect(() => {
    fetchPosts();
  }, [currentPage, filters, userRole, sellerId]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '12',
      });

      if (filters.approved !== null) {
        params.append('approved', filters.approved);
      }
      if (sellerId) {
        params.append('seller_id', sellerId);
      }

      const response = await fetch(`/api/posts?${params}`);
      const data = await response.json();

      if (response.ok) {
        setPosts(data.data || []);
        setTotalPages(data.pagination?.totalPages || 1);
      } else {
        setError(data.error || 'Failed to fetch posts');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchPosts();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to delete post');
      }
    } catch (err) {
      alert('Network error occurred');
    }
  };

  const handleApproval = async (postId, approved) => {
    try {
      const response = await fetch(`/api/posts/${postId}/approve`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ approved }),
      });

      if (response.ok) {
        fetchPosts();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to update approval status');
      }
    } catch (err) {
      alert('Network error occurred');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (isApproved) => {
    if (isApproved) {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-300">
          <CheckCircle className="w-3 h-3 mr-1" />
          Approved
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border border-yellow-300">
        <Clock className="w-3 h-3 mr-1" />
        Pending
      </span>
    );
  };

  if (loading && posts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#eea62b] border-t-transparent mx-auto"></div>
            <p className="mt-6 text-gray-600 text-lg font-medium">Loading posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-[#eea62b] to-yellow-400 p-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-3">
              {userRole === 'admin' ? 'Manage' : 'My'} Posts
            </h1>
            <p className="text-black text-lg font-semibold opacity-90">
              {userRole === 'admin' 
                ? 'Review and approve scrap material posts' 
                : 'Manage your posted scrap materials'}
            </p>
          </div>

          {/* Filters */}
          {userRole === 'admin' && (
            <div className="p-8 border-b border-gray-100">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                  <Filter className="w-5 h-5" />
                  Filter by:
                </div>
                <select
                  value={filters.approved || ''}
                  onChange={(e) => setFilters(prev => ({ 
                    ...prev, 
                    approved: e.target.value || null 
                  }))}
                  className="px-6 py-3 border-2 border-gray-200 rounded-full focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 hover:border-gray-300"
                >
                  <option value="">All Posts</option>
                  <option value="false">Pending Approval</option>
                  <option value="true">Approved</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center">
              <XCircle className="w-6 h-6 text-red-600 mr-3" />
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-12 text-center">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <Package className="w-12 h-12 text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No posts found</h3>
            <p className="text-gray-600 text-lg">
              {userRole === 'seller' 
                ? "You haven't created any posts yet." 
                : "No posts match your current filters."}
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Image */}
                <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                  {post.images && post.images.length > 0 ? (
                    <img
                      src={post.images[0]}
                      alt={post.material_type}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    {getStatusBadge(post.is_approved)}
                  </div>

                  {/* Image Count */}
                  {post.images && post.images.length > 1 && (
                    <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                      +{post.images.length - 1} more
                    </div>
                  )}

                  {/* Price Tag */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black px-3 py-2 rounded-full font-bold text-sm shadow-lg">
                    {formatPrice(post.price)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                      {post.material_type}
                    </h3>
                    <p className="text-gray-700 text-sm line-clamp-2">
                      {post.description}
                    </p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-[#eea62b]" />
                      <span className="truncate">{post.location}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <Package className="w-4 h-4 mr-2 text-[#eea62b]" />
                      <span>{post.quantity}</span>
                    </div>

                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2 text-[#eea62b]" />
                      <span>{formatDate(post.created_at)}</span>
                    </div>
                  </div>

                  {/* Company Info */}
                  <div className="border-t border-gray-100 pt-4 mb-4">
                    <p className="font-bold text-gray-900 text-sm mb-2">{post.company_name}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center text-xs text-gray-600">
                        <Phone className="w-3 h-3 mr-1" />
                        {post.contact_number}
                      </div>
                      {post.whatsapp_number && (
                        <div className="flex items-center text-xs text-gray-600">
                          <MessageCircle className="w-3 h-3 mr-1" />
                          WhatsApp
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.delivery_available && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-semibold">
                        Delivery Available
                      </span>
                    )}
                    {post.gst_included && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-semibold">
                        GST Included
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {userRole === 'admin' ? (
                      <>
                        <button
                          onClick={() => handleApproval(post.id, !post.is_approved)}
                          className={`flex-1 px-4 py-2.5 rounded-full text-sm font-bold flex items-center justify-center transition-all duration-200 shadow-sm ${
                            post.is_approved
                              ? 'bg-gradient-to-r from-red-100 to-red-200 text-red-700 hover:from-red-200 hover:to-red-300 hover:shadow-md'
                              : 'bg-gradient-to-r from-green-100 to-green-200 text-green-700 hover:from-green-200 hover:to-green-300 hover:shadow-md'
                          }`}
                        >
                          {post.is_approved ? (
                            <>
                              <XCircle className="w-4 h-4 mr-1" />
                              Reject
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Approve
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="px-4 py-2.5 bg-gradient-to-r from-red-100 to-red-200 text-red-700 rounded-full hover:from-red-200 hover:to-red-300 hover:shadow-md flex items-center justify-center shadow-sm transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black rounded-full hover:from-yellow-400 hover:to-[#eea62b] flex items-center justify-center text-sm font-bold shadow-md transition-all duration-200 hover:shadow-lg">
                          <Edit2 className="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="px-4 py-2.5 bg-gradient-to-r from-red-100 to-red-200 text-red-700 rounded-full hover:from-red-200 hover:to-red-300 hover:shadow-md flex items-center justify-center shadow-sm transition-all duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-6 py-3 bg-white border-2 border-gray-200 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-bold transition-all duration-200 hover:border-gray-300"
                >
                  Previous
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-6 py-3 rounded-full font-bold transition-all duration-200 ${
                        currentPage === pageNum
                          ? 'bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black shadow-lg'
                          : 'bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-6 py-3 bg-white border-2 border-gray-200 rounded-full hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-bold transition-all duration-200 hover:border-gray-300"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostsList;