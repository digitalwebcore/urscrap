'use client'
import React, { useState, useEffect } from 'react';
import { Search, Bell, Loader2, CheckCircle, XCircle, Phone, MapPin, Building, User, Eye, X, FileText, Filter } from 'lucide-react';

const BuyerRequestsTable = () => {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [processingIds, setProcessingIds] = useState(new Set());
  const [error, setError] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('');



  // Initialize with sample data
  useEffect(() => {

    const fetchBuyers = async (search = '') => {
      try {
        setLoading(true);

        const url = `${process.env.NEXT_PUBLIC_SITE_URL}api/buyers/unapproved`;
        const queryParams = search ? `?search=${encodeURIComponent(search)}` : '';

        const response = await fetch(`${url}${queryParams}`);
        const result = await response.json();

        console.log('Fetched buyers:', result);

        if (!response.ok) {
          throw new Error(result.error || 'Failed to fetch buyers');
        }

        setBuyers(result.data || []);
        setError(null);
        setLoading(false);

      } catch (err) {
        console.error('Error fetching buyers:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    // setBuyers(sampleBuyers);
    fetchBuyers();
    setLoading(false);
  }, []);

  // Handle search and filter
  const filteredBuyers = buyers.filter(buyer => {
    const matchesSearch = searchTerm === '' ||
      buyer.buyer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      buyer.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      buyer.users?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      buyer.users?.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      buyer.gst_number.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = filterCategory === '' || buyer.scrap_category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter
  const categories = [...new Set(buyers.map(buyer => buyer.scrap_category))];

  // Handle approve/reject actions
  const handleBuyerAction = async (buyerId, action) => {
    try {
      setProcessingIds(prev => new Set([...prev, buyerId]));

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setBuyers(prev => prev.filter(buyer => buyer.id !== buyerId));

    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(buyerId);
        return newSet;
      });
    }
  };

  // Handle GST certificate view
  const handleViewCertificate = (certificateUrl, buyerName) => {
    if (certificateUrl && certificateUrl !== '[object Object]') {
      setSelectedCertificate({
        url: certificateUrl,
        buyerName: buyerName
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
    return gstCertificateUrl && gstCertificateUrl !== '[object Object]' && gstCertificateUrl.trim() !== '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-yellow-200 sticky top-0 z-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-4 lg:p-6">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <h1 className="text-2xl font-bold text-gray-900">Buyer Requests</h1>
            {!loading && (
              <span className="bg-yellow-400 text-black text-sm font-bold px-3 py-1 rounded-full">
                {filteredBuyers.length} pending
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
                placeholder="Search buyers..."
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
            </div>
          )}

          {/* Loading state */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
              <span className="ml-2 text-gray-600">Loading buyer requests...</span>
            </div>
          ) : filteredBuyers.length === 0 ? (
            // Empty state
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
              <p className="text-gray-600">
                {searchTerm || filterCategory ? 'No buyers match your criteria.' : 'All buyer applications have been processed.'}
              </p>
            </div>
          ) : (
            // Table
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-yellow-100 border-b-2 border-yellow-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Buyer Info</th>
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
                  {filteredBuyers.map((buyer, index) => (
                    <tr key={buyer.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-yellow-25'} hover:bg-yellow-50 transition-colors`}>
                      {/* Buyer Info */}
                      <td className="px-4 py-4">
                        <div>
                          <div className="font-semibold text-gray-900">{buyer.buyer_name}</div>
                          <div className="text-sm text-yellow-600 font-medium">{buyer.company_name}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            <div className="flex items-center">
                              <User className="h-3 w-3 mr-1" />
                              {buyer.users?.name}
                            </div>
                            <div className="text-yellow-600">{buyer.users?.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-4 py-4">
                        <div className="text-sm">
                          <div className="flex items-center mb-1">
                            <Phone className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="font-medium">{buyer.phone_number}</span>
                          </div>
                          {buyer.whatsapp_number && (
                            <div className="flex items-center text-green-600">
                              <Phone className="h-3 w-3 mr-1" />
                              <span className="text-xs">WA: {buyer.whatsapp_number}</span>
                            </div>
                          )}
                          <div className="flex items-start mt-1">
                            <MapPin className="h-3 w-3 mr-1 text-gray-400 mt-0.5" />
                            <span className="text-xs text-gray-600">{buyer.address}</span>
                          </div>
                        </div>
                      </td>

                      {/* Business */}
                      <td className="px-4 py-4">
                        <div className="text-sm">
                          <div className="flex items-center">
                            <Building className="h-3 w-3 mr-1 text-gray-400" />
                            <span className="font-mono text-xs">{buyer.gst_number}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-4">
                        <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded-lg text-xs font-medium">
                          {buyer.scrap_category}
                        </span>
                      </td>

                      {/* Membership */}
                      <td className="px-4 py-4">
                        <div className="space-y-1">
                          {getMembershipBadge(buyer.membership_paid, buyer.orderId, buyer.paymentId)}
                          {buyer.membership_plan && (
                            <div className="text-xs text-gray-600">
                              {buyer.membership_plan} - {buyer.membership_duration}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Certificate */}
                      <td className="px-4 py-4">
                        {hasValidGstCertificate(buyer.gst_certificate_url) ? (
                          <button
                            onClick={() => handleViewCertificate(buyer.gst_certificate_url, buyer.buyer_name)}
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
                          {formatDate(buyer.created_at)}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4">
                        <div className="flex space-x-2 justify-center">
                          <button
                            onClick={() => handleBuyerAction(buyer.id, 'approve')}
                            disabled={processingIds.has(buyer.id)}
                            className="flex items-center px-3 py-1.5 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                          >
                            {processingIds.has(buyer.id) ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            )}
                            Approve
                          </button>

                          <button
                            onClick={() => handleBuyerAction(buyer.id, 'reject')}
                            disabled={processingIds.has(buyer.id)}
                            className="flex items-center px-3 py-1.5 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                          >
                            {processingIds.has(buyer.id) ? (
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
                <p className="text-sm text-gray-600">{selectedCertificate.buyerName}</p>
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
                  onError={() => {
                    setImageLoading(false);
                    setError('Failed to load certificate image');
                  }}
                  onLoadStart={() => setImageLoading(true)}
                />
              </div>
            </div>

            {/* Modal Footer */}
            {/* <div className="flex items-center justify-end p-4 border-t-2 border-yellow-100 bg-yellow-50 space-x-2">
              <a
                href={selectedCertificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-yellow-400 text-black text-sm rounded-lg hover:bg-yellow-500 transition-colors font-bold"
              >
                Open in New Tab
              </a>
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors font-bold"
              >
                Close
              </button>
            </div> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerRequestsTable;