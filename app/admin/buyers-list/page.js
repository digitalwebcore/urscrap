'use client'
import React, { useState, useEffect } from 'react';
import { Eye, X, CheckCircle, XCircle, Phone, MapPin, FileText, CreditCard, Mail, Building, User, Hash, Trash2, AlertTriangle } from 'lucide-react';

const BuyersTable = () => {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, buyer: null });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBuyers();
  }, []);

  const fetchBuyers = async () => {
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/buyers', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data)
      setBuyers(data.buyers || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBuyer = async (buyerId) => {
    setDeleting(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/buyers/${buyerId}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete buyer');
      }

      // Remove the buyer from the state
      setBuyers(buyers.filter(buyer => buyer.id !== buyerId));
      setDeleteModal({ open: false, buyer: null });
      
      // Show success message (you can implement a toast notification here)
      alert('Buyer account deleted successfully');
      
    } catch (err) {
      console.error('Error deleting buyer:', err);
      alert('Error deleting buyer: ' + err.message);
    } finally {
      setDeleting(false);
    }
  };

  const openDeleteModal = (buyer) => {
    setDeleteModal({ open: true, buyer });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ open: false, buyer: null });
  };

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  const StatusBadge = ({ isApproved }) => (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
      isApproved 
        ? 'bg-green-100 text-green-800' 
        : 'bg-red-100 text-red-800'
    }`}>
      {isApproved ? <CheckCircle size={12} /> : <XCircle size={12} />}
      {isApproved ? 'Approved' : 'Pending'}
    </span>
  );

  const MembershipBadge = ({ membershipPaid }) => (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
      membershipPaid 
        ? 'bg-yellow-100 text-yellow-800' 
        : 'bg-gray-100 text-gray-800'
    }`}>
      <CreditCard size={12} />
      {membershipPaid ? 'Paid' : 'Unpaid'}
    </span>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600 mx-auto mb-4"></div>
          <p className="text-yellow-600 font-medium">Loading buyers data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg border border-red-200">
          <div className="text-red-600 text-center">
            <XCircle size={48} className="mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Error Loading Data</h2>
            <p className="text-gray-600">{error}</p>
            <button 
              onClick={fetchBuyers}
              className="mt-4 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              Try Again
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
          <h1 className="text-3xl font-bold text-yellow-900 mb-2">Buyers Management</h1>
          <p className="text-yellow-600">Manage and view all registered buyers in the system</p>
          <div className="mt-4 bg-white px-4 py-2 rounded-lg shadow-sm border border-yellow-200 inline-block">
            <span className="text-yellow-800 font-medium">
              <User size={16} className="inline mr-1" />
              Total Registered Buyers: {buyers.length}
            </span>
          </div>
        </div>

        {/* Mobile Cards View */}
        <div className="block lg:hidden space-y-4">
          {buyers.map((buyer) => (
            <div key={buyer.id} className="bg-white rounded-lg shadow-md border border-yellow-200 p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Building size={16} className="text-yellow-600" />
                    <span className="text-xs text-yellow-600 font-medium">COMPANY</span>
                  </div>
                  <h3 className="font-semibold text-yellow-900 text-lg">{buyer.company_name}</h3>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <User size={14} className="text-yellow-600" />
                    <span className="text-xs text-yellow-600 font-medium">BUYER NAME</span>
                  </div>
                  <p className="text-yellow-700">{buyer.buyer_name}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <StatusBadge isApproved={buyer.is_approved} />
                  <MembershipBadge membershipPaid={buyer.membership_paid} />
                </div>
              </div>
              
              <div className="space-y-3 text-sm">
                <div>
                  <div className="flex items-center gap-2 text-yellow-600 mb-1">
                    <MapPin size={14} />
                    <span className="text-xs font-medium">ADDRESS</span>
                  </div>
                  <span className="text-gray-700 text-sm">{buyer.address}</span>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-yellow-600 mb-1">
                    <Phone size={14} />
                    <span className="text-xs font-medium">PHONE</span>
                  </div>
                  <span className="text-gray-700">{buyer.phone_number}</span>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-yellow-600 mb-1">
                    <Hash size={14} />
                    <span className="text-xs font-medium">GST NUMBER</span>
                  </div>
                  <span className="text-gray-700 font-mono text-sm">{buyer.gst_number}</span>
                </div>
                
                {buyer.scrap_category && (
                  <div>
                    <div className="flex items-center gap-2 text-yellow-600 mb-1">
                      <FileText size={14} />
                      <span className="text-xs font-medium">SCRAP CATEGORY</span>
                    </div>
                    <div className="bg-yellow-100 px-2 py-1 rounded text-yellow-800 text-sm">
                      {buyer.scrap_category}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex gap-2">
                {buyer.gst_certificate_url && (
                  <button
                    onClick={() => openImageModal(buyer.gst_certificate_url)}
                    className="flex-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye size={16} />
                    View GST Certificate
                  </button>
                )}
                <button
                  onClick={() => openDeleteModal(buyer)}
                  className="bg-red-100 hover:bg-red-200 text-red-800 py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block bg-white rounded-lg shadow-lg border border-yellow-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-yellow-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <Building size={16} />
                      Company Details
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      Buyer Name
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <Phone size={16} />
                      Contact Info
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <Hash size={16} />
                      GST Number
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <FileText size={16} />
                      Category
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} />
                      Approval Status
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <CreditCard size={16} />
                      Membership
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <Eye size={16} />
                      Certificate
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <Trash2 size={16} />
                      Actions
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-yellow-100">
                {buyers.map((buyer, index) => (
                  <tr key={buyer.id} className={`hover:bg-yellow-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-yellow-25'
                  }`}>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-yellow-900">{buyer.company_name}</div>
                        <div className="text-sm text-gray-500 max-w-xs truncate mt-1" title={buyer.address}>
                          <MapPin size={12} className="inline mr-1" />
                          {buyer.address}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-yellow-800 font-medium">{buyer.buyer_name}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm space-y-1">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Phone size={12} />
                          <span className="font-medium">{buyer.phone_number}</span>
                        </div>
                        {buyer.whatsapp_number && (
                          <div className="text-green-600 text-xs">
                            <span className="font-medium">WhatsApp:</span> {buyer.whatsapp_number}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-mono text-gray-700 bg-gray-50 px-2 py-1 rounded">
                        {buyer.gst_number}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {buyer.scrap_category ? (
                        <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                          {buyer.scrap_category}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs italic">Not specified</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge isApproved={buyer.is_approved} />
                    </td>
                    <td className="px-6 py-4">
                      <MembershipBadge membershipPaid={buyer.membership_paid} />
                    </td>
                    <td className="px-6 py-4">
                      {buyer.gst_certificate_url ? (
                        <button
                          onClick={() => openImageModal(buyer.gst_certificate_url)}
                          className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 p-2 rounded-lg transition-colors flex items-center gap-1"
                          title="View GST Certificate"
                        >
                          <Eye size={16} />
                          <span className="text-xs">View</span>
                        </button>
                      ) : (
                        <span className="text-gray-400 text-xs italic">No certificate</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openDeleteModal(buyer)}
                        className="bg-red-100 hover:bg-red-200 text-red-800 p-2 rounded-lg transition-colors flex items-center gap-1"
                        title="Delete Buyer"
                      >
                        <Trash2 size={16} />
                        <span className="text-xs">Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empty State */}
        {buyers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-yellow-200">
            <div className="text-yellow-300 mb-4">
              <FileText size={64} className="mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-yellow-900 mb-2">No Buyers Found</h3>
            <p className="text-yellow-600">There are no registered buyers in the system at the moment.</p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-4 border-b border-yellow-200 bg-yellow-50">
              <h3 className="text-lg font-semibold text-yellow-900 flex items-center gap-2">
                <FileText size={20} />
                GST Certificate Preview
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 transition-colors p-1 rounded-full hover:bg-gray-100"
                title="Close"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              <img
                src={selectedImage}
                alt="GST Certificate"
                className="max-w-full max-h-[70vh] object-contain mx-auto rounded-lg shadow-sm"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y3ZjdmNyIvPjx0ZXh0IHg9IjEwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBub3QgZm91bmQ8L3RleHQ+PC9zdmc+';
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-3 p-6 border-b border-red-200 bg-red-50">
              <div className="bg-red-100 p-2 rounded-full">
                <AlertTriangle size={24} className="text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-red-900">Delete Buyer Account</h3>
                <p className="text-sm text-red-700">This action cannot be undone</p>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                Are you sure you want to delete <strong>{deleteModal.buyer?.buyer_name}</strong> from{' '}
                <strong>{deleteModal.buyer?.company_name}</strong>?
              </p>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-red-800">
                  <strong>Warning:</strong> This will permanently delete:
                </p>
                <ul className="text-sm text-red-700 mt-2 ml-4 list-disc">
                  <li>The buyer's account and profile</li>
                  <li>All associated deal requests</li>
                  <li>The linked user account</li>
                </ul>
              </div>
              
              <div className="flex gap-3 justify-end">
                <button
                  onClick={closeDeleteModal}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  disabled={deleting}
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteBuyer(deleteModal.buyer.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  disabled={deleting}
                >
                  {deleting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete Permanently
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyersTable;