'use client'
import React, { useState, useEffect } from 'react';
import { Search, Bell, Loader2, CheckCircle, XCircle, Phone, MapPin, Building, User, FileText, X, Eye, Filter } from 'lucide-react';

const SellerRequestsTable = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [processingIds, setProcessingIds] = useState(new Set());
  const [error, setError] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('');

  // Fetch unapproved sellers
  const fetchSellers = async (search = '') => {
    try {
      setLoading(true);
      const response = await fetch('/api/seller/unapproved');
      const data = await response.json();

      // Filter by search term if provided
      let filteredData = data.data;
      if (search) {
        filteredData = data.data.filter(seller =>
          seller.seller_name.toLowerCase().includes(search.toLowerCase()) ||
          seller.company_name.toLowerCase().includes(search.toLowerCase()) ||
          seller.users?.name?.toLowerCase().includes(search.toLowerCase()) ||
          seller.users?.email?.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      setSellers(filteredData);
      setError(null);
      setLoading(false);

    } catch (err) {
      console.error('Error fetching sellers:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  // Handle search and filter
  const filteredSellers = sellers.filter(seller => {
    const matchesSearch = searchTerm === '' ||
      seller.seller_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.users?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.users?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.gst_number.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = filterCategory === '' || seller.scrap_category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter
  const categories = [...new Set(sellers.map(seller => seller.scrap_category))];

  // Handle approve/reject actions
  const handleSellerAction = async (sellerId, action) => {
    try {
      console.log(sellerId, 'this is seller id');
      setProcessingIds(prev => new Set([...prev, sellerId]));
      const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/seller/${sellerId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `Failed to ${action} seller`);
      }

      setSellers(prev => prev.filter(seller => seller.id !== sellerId));
      console.log(`Seller ${action}d successfully`);

    } catch (err) {
      console.error(`Error ${action}ing seller:`, err);
      setError(err.message);
    } finally {
      setProcessingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(sellerId);
        return newSet;
      });
    }
  };

  // Handle GST certificate view
  const handleViewCertificate = (certificateUrl, sellerName) => {
    if (certificateUrl && certificateUrl !== '[object Object]' && certificateUrl.startsWith('http')) {
      setSelectedCertificate({
        url: certificateUrl,
        sellerName: sellerName
      });
    }
  };

  // Close modal
  const closeModal = () => {
    setSelectedCertificate(null);
    setImageLoading(false);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get membership status badge
  const getMembershipBadge = (membershipPaid, orderId, paymentId) => {
    if (membershipPaid && (orderId || paymentId)) {
      return (
        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
          ✓ Paid
        </span>
      );
    } else if (membershipPaid) {
      return (
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
          Paid
        </span>
      );
    } else {
      return (
        <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full font-medium">
          Unpaid
        </span>
      );
    }
  };

  // Check if GST certificate is available
  const hasValidGstCertificate = (gstCertificateUrl) => {
    return gstCertificateUrl && gstCertificateUrl !== '[object Object]' && gstCertificateUrl.startsWith('http');
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-yellow-200 sticky top-0 z-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-4 lg:p-6">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <h1 className="text-2xl font-bold text-gray-900">Seller Requests</h1>
            {!loading && (
              <span className="bg-yellow-400 text-black text-sm font-bold px-3 py-1 rounded-full">
                {filteredSellers.length} pending
              </span>
            )}
          </div>

          {/* Search and Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search sellers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border-2 border-yellow-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 w-full sm:w-64"
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-5 w-5 text-gray-400" />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border-2 border-yellow-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 w-full sm:w-48"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 lg:p-6">
        <div className="bg-white rounded-xl shadow-lg border-2 border-yellow-200 overflow-hidden">
          {/* Error state */}
          {error && (
            <div className="m-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
              <button
                onClick={() => fetchSellers()}
                className="mt-2 text-sm text-red-700 hover:text-red-800 underline font-medium"
              >
                Try again
              </button>
            </div>
          )}

          {/* Loading state */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
              <span className="ml-2 text-gray-600">Loading seller requests...</span>
            </div>
          ) : filteredSellers.length === 0 ? (
            // Empty state
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
              <p className="text-gray-600">
                {searchTerm || filterCategory ? 'No sellers match your criteria.' : 'All seller applications have been processed.'}
              </p>
            </div>
          ) : (
            // Table
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-yellow-100 border-b-2 border-yellow-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Seller Info</th>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Contact</th>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Business</th>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Category</th>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Membership</th>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Certificate</th>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Applied</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-yellow-100">
                  {filteredSellers.map((seller, index) => (
                    <tr key={seller.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-yellow-25'} hover:bg-yellow-50 transition-colors`}>
                      {/* Seller Info */}
                      <td className="px-4 py-4">
                        <div>
                          <div className="font-semibold text-gray-900">{seller.seller_name}</div>
                          <div className="text-sm text-yellow-600 font-medium">{seller.company_name}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            <div className="flex items-center">
                              <User className="h-3 w-3 mr-1" />
                              {seller.users?.name}
                            </div>
                            <div className="text-yellow-600">{seller.users?.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-4 py-4">
                        <div className="text-sm">
                          <div className="flex items-center mb-1">
                            <Phone className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="font-medium">{seller.phone_number}</span>
                          </div>
                          {seller.whatsapp_number && (
                            <div className="flex items-center text-green-600">
                              <Phone className="h-3 w-3 mr-1" />
                              <span className="text-xs">WA: {seller.whatsapp_number}</span>
                            </div>
                          )}
                          <div className="flex items-start mt-1">
                            <MapPin className="h-3 w-3 mr-1 text-gray-400 mt-0.5" />
                            <span className="text-xs text-gray-600">{seller.address}</span>
                          </div>
                        </div>
                      </td>

                      {/* Business */}
                      <td className="px-4 py-4">
                        <div className="text-sm">
                          <div className="flex items-center">
                            <Building className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="font-mono text-xs">{seller.gst_number}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-4">
                        <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded-lg text-xs font-medium">
                          {seller.scrap_category}
                        </span>
                      </td>

                      {/* Membership */}
                      <td className="px-4 py-4">
                        <div className="space-y-1">
                          {getMembershipBadge(seller.membership_paid, seller.orderId, seller.paymentId)}
                          {(seller.orderId || seller.paymentId) && (
                            <div className="text-xs text-gray-600">
                              {seller.orderId && (
                                <div className="font-mono">Order: {seller.orderId}</div>
                              )}
                              {seller.paymentId && (
                                <div className="font-mono">Payment: {seller.paymentId}</div>
                              )}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Certificate */}
                      <td className="px-4 py-4">
                        {hasValidGstCertificate(seller.gst_certificate_url) ? (
                          <button
                            onClick={() => handleViewCertificate(seller.gst_certificate_url, seller.seller_name)}
                            className="flex items-center text-yellow-600 hover:text-yellow-800 text-sm font-medium transition-colors"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </button>
                        ) : (
                          <span className="text-red-600 text-sm">Not Available</span>
                        )}
                      </td>

                      {/* Applied Date */}
                      <td className="px-4 py-4">
                        <span className="text-xs text-gray-600">
                          {formatDate(seller.created_at)}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4">
                        <div className="flex space-x-2 justify-center">
                          <button
                            onClick={() => handleSellerAction(seller.id, 'approve')}
                            disabled={processingIds.has(seller.id)}
                            className="flex items-center px-3 py-1.5 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                          >
                            {processingIds.has(seller.id) ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            )}
                            Approve
                          </button>

                          <button
                            onClick={() => handleSellerAction(seller.id, 'reject')}
                            disabled={processingIds.has(seller.id)}
                            className="flex items-center px-3 py-1.5 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                          >
                            {processingIds.has(seller.id) ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : (
                              <XCircle className="h-3 w-3 mr-1" />
                            )}
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* GST Certificate Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] w-full overflow-hidden border-4 border-yellow-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b-2 border-yellow-100 bg-yellow-50">
              <div>
                <h3 className="text-lg font-bold text-gray-900">GST Certificate</h3>
                <p className="text-sm text-gray-600">{selectedCertificate.sellerName}</p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-yellow-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 overflow-auto max-h-[calc(90vh-120px)]">
              <div className="flex items-center justify-center">
                {imageLoading && (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
                    <span className="ml-2 text-gray-600">Loading certificate...</span>
                  </div>
                )}
                <img
                  src={selectedCertificate.url}
                  alt="GST Certificate"
                  className={`max-w-full h-auto rounded-lg shadow-lg ${imageLoading ? 'hidden' : 'block'}`}
                  onLoad={() => setImageLoading(false)}
                  onError={(e) => {
                    setImageLoading(false);
                    e.target.src = 'https://via.placeholder.com/400x300/f0f0f0/666?text=Image+Not+Available';
                  }}
                  onLoadStart={() => setImageLoading(true)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerRequestsTable;