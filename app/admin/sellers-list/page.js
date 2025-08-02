'use client'
import React, { useState, useEffect } from 'react';
import { Eye, X, Phone, MessageCircle, Building2, FileText, Calendar, CheckCircle, XCircle, DollarSign, User, Hash, MapPin, Trash2, AlertTriangle } from 'lucide-react';

const SellersListPage = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, seller: null });
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/seller');
      if (!response.ok) {
        throw new Error('Failed to fetch sellers');
      }
      const data = await response.json();
      setSellers(data.sellers);
      setTotalCount(data.sellers.length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const openCertificateModal = (certificateUrl, companyName) => {
    if (certificateUrl) {
      setSelectedCertificate({ url: certificateUrl, company: companyName });
    }
  };

  const closeCertificateModal = () => {
    setSelectedCertificate(null);
  };

  const openDeleteModal = (seller) => {
    setDeleteModal({ isOpen: true, seller });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, seller: null });
  };

  const deleteSeller = async () => {
    if (!deleteModal.seller) return;

    try {
      setDeleteLoading(true);
      const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/seller/${deleteModal.seller.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete seller');
      }

      // Remove seller from local state
      setSellers(prevSellers => prevSellers.filter(s => s.id !== deleteModal.seller.id));
      setTotalCount(prevCount => prevCount - 1);
      
      closeDeleteModal();
      
      // Show success message (you can replace this with a toast notification)
      alert('Seller deleted successfully');
    } catch (err) {
      console.error('Error deleting seller:', err);
      alert('Error deleting seller: ' + err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (isApproved) => {
    return isApproved ? (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <CheckCircle className="w-3 h-3 mr-1" />
        Approved
      </span>
    ) : (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
        <XCircle className="w-3 h-3 mr-1" />
        Pending
      </span>
    );
  };

  const getMembershipBadge = (membershipPaid) => {
    return membershipPaid ? (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        <DollarSign className="w-3 h-3 mr-1" />
        Paid
      </span>
    ) : (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
        <XCircle className="w-3 h-3 mr-1" />
        Unpaid
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600 mx-auto mb-4"></div>
              <p className="text-yellow-600 font-medium">Loading sellers data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white p-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <XCircle className="mx-auto h-12 w-12 text-red-600 mb-4" />
            <div className="text-red-600 text-lg font-medium mb-2">Error Loading Sellers</div>
            <div className="text-red-500 mb-4">{error}</div>
            <button 
              onClick={fetchSellers}
              className="mt-4 px-4 py-2 bg-[#eea62b] text-white rounded-lg hover:bg-[#eea62b] transition-colors"
            >
              Retry Loading
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-purple-900 mb-2">Sellers Directory</h1>
              <p className="text-[#eea62b]">Manage and view all registered sellers</p>
            </div>
            <div className="bg-white rounded-lg shadow-md px-6 py-4 border border-purple-200">
              <div className="text-2xl font-bold text-[#eea62b]">{totalCount}</div>
              <div className="text-sm text-[#eea62b]">Total Sellers</div>
            </div>
          </div>
        </div>

        {/* Sellers Table */}
        <div className="bg-white rounded-lg shadow-lg border border-yellow-200 overflow-hidden">
          {sellers.length === 0 ? (
            <div className="p-8 text-center">
              <Building2 className="mx-auto h-12 w-12 text-purple-300 mb-4" />
              <h3 className="text-lg font-medium text-purple-900 mb-2">No Sellers Found</h3>
              <p className="text-[#eea62b]">No sellers have registered yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#eea62b] text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        Company Details
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Contact Info
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4" />
                        GST Information
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Status
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Joined Date
                      </div>
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        Actions
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-yellow-100">
                  {sellers.map((seller, index) => (
                    <tr key={seller.id} className={`hover:bg-yellow-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-yellow-25'
                    }`}>
                      {/* Company Details */}
                      <td className="px-4 py-4">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-[#eea62b]" />
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium text-yellow-900 truncate">
                              {seller.company_name}
                            </div>
                            <div className="text-sm text-[#eea62b]">{seller.seller_name}</div>
                            <div className="text-xs text-[#eea62b] mt-1 sm:hidden">
                              {seller.phone_number}
                            </div>
                            {seller.scrap_category && (
                              <div className="text-xs text-[#eea62b] mt-1">
                                Category: {seller.scrap_category}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Contact - Hidden on mobile */}
                      <td className="px-4 py-4 hidden md:table-cell">
                        <div className="space-y-1">
                          <div className="flex items-center text-sm text-[#eea62b]">
                            <Phone className="w-3 h-3 mr-1" />
                            {seller.phone_number}
                          </div>
                          {seller.whatsapp_number && (
                            <div className="flex items-center text-sm text-[#eea62b]">
                              <MessageCircle className="w-3 h-3 mr-1" />
                              {seller.whatsapp_number}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* GST Info - Hidden on mobile/tablet */}
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <div className="text-sm text-[#eea62b] font-mono">
                          {seller.gst_number}
                        </div>
                        {seller.gst_certificate_url && (
                          <button
                            onClick={() => openCertificateModal(seller.gst_certificate_url, seller.company_name)}
                            className="mt-1 text-xs text-[#eea62b] hover:text-purple-800 flex items-center"
                          >
                            <FileText className="w-3 h-3 mr-1" />
                            View Certificate
                          </button>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <div className="space-y-2">
                          <div>
                            <div className="text-xs text-yellow-600 font-medium mb-1">APPROVAL</div>
                            {getStatusBadge(seller.is_approved)}
                          </div>
                          <div>
                            <div className="text-xs text-yellow-600 font-medium mb-1">MEMBERSHIP</div>
                            {getMembershipBadge(seller.membership_paid)}
                          </div>
                        </div>
                      </td>

                      {/* Joined Date - Hidden on mobile */}
                      <td className="px-4 py-4 hidden sm:table-cell">
                        <div className="flex items-center text-sm text-[#eea62b]">
                          <Calendar className="w-3 h-3 mr-1" />
                          {formatDate(seller.created_at)}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4">
                        <div className="flex space-x-2">
                          {seller.gst_certificate_url ? (
                            <button
                              onClick={() => openCertificateModal(seller.gst_certificate_url, seller.company_name)}
                              className="p-1 text-[#eea62b] hover:text-purple-800 hover:bg-purple-100 rounded"
                              title="View GST Certificate"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          ) : (
                            <span className="text-gray-400 text-xs italic p-1">No cert</span>
                          )}
                          <button
                            onClick={() => openDeleteModal(seller)}
                            className="p-1 text-red-500 hover:text-red-700 hover:bg-red-100 rounded"
                            title="Delete Seller"
                          >
                            <Trash2 className="w-4 h-4" />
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

        {/* Mobile Card View for Additional Info */}
        <div className="md:hidden mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-yellow-900 mb-4">Detailed View</h2>
          {sellers.map((seller) => (
            <div key={`mobile-${seller.id}`} className="bg-white rounded-lg shadow-md border border-yellow-200 p-4">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-medium text-purple-900">{seller.company_name}</h3>
                <span className="text-xs text-[#eea62b]">{formatDate(seller.created_at)}</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="text-[#eea62b]">📍 {seller.address}</div>
                <div className="text-[#eea62b] font-mono">GST: {seller.gst_number}</div>
                
                <div>
                  <div className="flex items-center gap-2 text-yellow-600 mb-1">
                    <Hash className="w-3 h-3" />
                    <span className="text-xs font-medium">GST NUMBER</span>
                  </div>
                  <div className="text-yellow-700 font-mono bg-gray-50 px-2 py-1 rounded text-sm">
                    {seller.gst_number}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-3 border-t border-yellow-100">
                  <div className="flex flex-wrap gap-2">
                    {getStatusBadge(seller.is_approved)}
                    {getMembershipBadge(seller.membership_paid)}
                  </div>
                  <div className="flex gap-2">
                    {seller.gst_certificate_url && (
                      <button
                        onClick={() => openCertificateModal(seller.gst_certificate_url, seller.company_name)}
                        className="text-[#eea62b] hover:text-purple-800 text-sm flex items-center"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Certificate
                      </button>
                    )}
                    <button
                      onClick={() => openDeleteModal(seller)}
                      className="text-red-500 hover:text-red-700 text-sm flex items-center"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GST Certificate Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-4 border-b border-yellow-200 bg-yellow-50">
              <h3 className="text-lg font-medium text-yellow-900 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                GST Certificate Preview - {selectedCertificate.company}
              </h3>
              <button
                onClick={closeCertificateModal}
                className="p-1 hover:bg-yellow-100 rounded-full transition-colors"
                title="Close"
              >
                <X className="w-5 h-5 text-[#eea62b]" />
              </button>
            </div>
            <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
              <img
                src={selectedCertificate.url}
                alt="GST Certificate"
                className="w-full h-auto rounded-lg shadow-md"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="hidden text-center py-8 text-[#eea62b]">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Unable to load certificate image</p>
                <p className="text-sm text-gray-500 mt-1">Please check the image URL or try again later</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-3 p-4 border-b border-gray-200">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Delete Seller Account</h3>
                <p className="text-sm text-gray-500">This action cannot be undone</p>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-gray-700 mb-4">
                Are you sure you want to delete <strong>{deleteModal.seller?.company_name}</strong>?
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-red-800">
                  <strong>Warning:</strong> This will permanently delete:
                </p>
                <ul className="text-sm text-red-700 mt-2 ml-4 list-disc">
                  <li>Seller account and profile</li>
                  <li>All associated posts and listings</li>
                  <li>All deal records</li>
                  <li>User account data</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 border-t border-gray-200">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                disabled={deleteLoading}
              >
                Cancel
              </button>
              <button
                onClick={deleteSeller}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors flex items-center gap-2"
                disabled={deleteLoading}
              >
                {deleteLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete Seller
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellersListPage;