'use client'
import React, { useState } from 'react';
import { Eye, MapPin, Phone, MessageCircle, Building, Package, Calendar, User, Mail, Filter, Search, X, ExternalLink, Truck, CreditCard, FileText, MapPin as LocationIcon, Building2, UserCheck, Clock } from 'lucide-react';

const DealWithUsPage = () => {
  // Sample data based on your provided JSON
  const dealData = {
    "deals": [
      {
        "id": 8,
        "created_at": "2025-06-26T02:55:42.364+00:00",
        "user_id": "d81df6f6-716b-49c3-8944-0fbb2b3cc213",
        "post_id": "cfb18a8a-dd2a-4532-a657-357ac04f63d1",
        "posts": {
          "id": "cfb18a8a-dd2a-4532-a657-357ac04f63d1",
          "price": 15000,
          "images": [
            "https://res.cloudinary.com/dozjn4htx/image/upload/v1750882289/scrap_materials/x9ka8e5k6edczxa4pxrs.png"
          ],
          "location": "thane",
          "seller_id": "e4f6e763-05b9-4c47-a609-9fa4264d964e",
          "created_at": "2025-06-25T20:11:49.237159+00:00",
          "description": "asdfasd",
          "is_approved": true,
          "company_name": "interprises",
          "gst_included": true,
          "quantityUnit": null,
          "material_type": "Paper Scrap",
          "quantityValue": null,
          "contact_number": "8591924243",
          "whatsapp_number": "8591924243",
          "delivery_available": true
        },
        "users": {
          "id": "d81df6f6-716b-49c3-8944-0fbb2b3cc213",
          "name": "uday",
          "role": "buyer",
          "email": "udaythakare983@gmail.com",
          "created_at": "2025-06-26T02:55:34.179+00:00"
        },
        "buyer": {
          "id": "b87d8342-d34e-4b97-90b4-465c34e909af",
          "user_id": "d81df6f6-716b-49c3-8944-0fbb2b3cc213",
          "company_name": "aibi",
          "buyer_name": "uday",
          "address": "airoli",
          "gst_number": "",
          "phone_number": "9867302261",
          "created_at": "2025-06-21T06:15:26.262144+00:00",
          "gst_certificate_url": null,
          "orderId": null,
          "paymentId": null,
          "whatsapp_number": null,
          "scrap_category": null,
          "is_approved": true,
          "membership_paid": false,
          "membership_plan": null,
          "membership_duration": null
        }
      },
      {
        "id": 9,
        "created_at": "2025-06-26T02:55:45.385+00:00",
        "user_id": "d81df6f6-716b-49c3-8944-0fbb2b3cc213",
        "post_id": "cb06aa60-39bc-4102-aef7-4bd2344f50be",
        "posts": {
          "id": "cb06aa60-39bc-4102-aef7-4bd2344f50be",
          "price": 10000,
          "images": [
            "https://res.cloudinary.com/dozjn4htx/image/upload/v1750788751/scrap_materials/tkbfkez24vkzf0ukomwl.png"
          ],
          "location": "thane",
          "seller_id": "349d0147-9269-449f-ba08-0d826dd45537",
          "created_at": "2025-06-24T18:12:49.179073+00:00",
          "description": "thahaha",
          "is_approved": true,
          "company_name": "interprises",
          "gst_included": true,
          "quantityUnit": null,
          "material_type": "Metal Scrap",
          "quantityValue": null,
          "contact_number": "8595686235",
          "whatsapp_number": "9858623455",
          "delivery_available": true
        },
        "users": {
          "id": "d81df6f6-716b-49c3-8944-0fbb2b3cc213",
          "name": "uday",
          "role": "buyer",
          "email": "udaythakare983@gmail.com",
          "created_at": "2025-06-26T02:55:34.179+00:00"
        },
        "buyer": {
          "id": "b87d8342-d34e-4b97-90b4-465c34e909af",
          "user_id": "d81df6f6-716b-49c3-8944-0fbb2b3cc213",
          "company_name": "aibi",
          "buyer_name": "uday",
          "address": "airoli",
          "gst_number": "",
          "phone_number": "9867302261",
          "created_at": "2025-06-21T06:15:26.262144+00:00",
          "gst_certificate_url": null,
          "orderId": null,
          "paymentId": null,
          "whatsapp_number": null,
          "scrap_category": null,
          "is_approved": true,
          "membership_paid": false,
          "membership_plan": null,
          "membership_duration": null
        }
      },
      {
        "id": 10,
        "created_at": "2025-06-26T20:45:15.895+00:00",
        "user_id": "8675935d-612e-40ba-a2fc-20b1de92ad36",
        "post_id": "4eb56f63-9176-45bb-84f2-d56b52067191",
        "posts": {
          "id": "4eb56f63-9176-45bb-84f2-d56b52067191",
          "price": 15000,
          "images": [
            "https://res.cloudinary.com/dozjn4htx/image/upload/v1750969818/scrap_materials/zjbhpkvssmkwxuj5mxht.webp",
            "https://res.cloudinary.com/dozjn4htx/image/upload/v1750970006/scrap_materials/m7ojjqclohdatvqakgkr.jpg",
            "https://res.cloudinary.com/dozjn4htx/image/upload/v1750970006/scrap_materials/yfv4gvrzcntyf5lkrubp.jpg"
          ],
          "location": "Tamil Nadu",
          "seller_id": "a788ef31-4b16-4936-87b0-40d8e4bdaf29",
          "created_at": "2025-06-26T20:33:55.2511+00:00",
          "description": "Selling assorted metal scrap including iron, steel, and aluminum – ideal for recycling and industrial use. Clean and sorted material, available in bulk.",
          "is_approved": true,
          "company_name": "Seller_company",
          "gst_included": true,
          "quantityUnit": null,
          "material_type": "Metal Scrap",
          "quantityValue": null,
          "contact_number": "8595686235",
          "whatsapp_number": "9858623455",
          "delivery_available": true
        },
        "users": {
          "id": "8675935d-612e-40ba-a2fc-20b1de92ad36",
          "name": "New_buyer",
          "role": "buyer",
          "email": "buyer123@gmai.com",
          "created_at": "2025-06-26T20:44:40.792+00:00"
        },
        "buyer": {
          "id": "43bd5271-6e59-4a02-99f5-37c592bc3454",
          "user_id": "8675935d-612e-40ba-a2fc-20b1de92ad36",
          "company_name": "New_buyer",
          "buyer_name": "rama",
          "address": "Kerala",
          "gst_number": "22AAAAA0000A1Z3",
          "phone_number": "8591924243",
          "created_at": "2025-06-26T20:43:17.453587+00:00",
          "gst_certificate_url": "https://res.cloudinary.com/dozjn4htx/image/upload/v1750970548/gst_certificates/xsqylooa8ujnowchi0re.jpg",
          "orderId": "order_Qlxc1nFibD22Li",
          "paymentId": "pay_QlxcD9PJF5xmMd",
          "whatsapp_number": "8591914243",
          "scrap_category": "Other",
          "is_approved": true,
          "membership_paid": true,
          "membership_plan": null,
          "membership_duration": null
        }
      }
    ],
    "count": 3
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedModal, setSelectedModal] = useState(null);
  const [modalType, setModalType] = useState('');

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const getQuantityDisplay = (deal) => {
    if (deal.posts.quantityValue && deal.posts.quantityUnit) {
      return `${deal.posts.quantityValue} ${deal.posts.quantityUnit}`;
    }
    return 'Not specified';
  };

  const openModal = (deal, type) => {
    setSelectedModal(deal);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedModal(null);
    setModalType('');
  };

  const filteredDeals = dealData.deals.filter(deal => {
    const matchesSearch = deal.users.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.posts.material_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deal.posts.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === 'all' || deal.users.role === filterRole;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'approved' && deal.posts.is_approved) ||
                         (filterStatus === 'pending' && !deal.posts.is_approved);
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Modal Components
  const BuyerModal = ({ deal, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center">
            <User className="mr-2 h-6 w-6" />
            Buyer Details
          </h2>
          <button onClick={onClose} className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <label className="text-sm font-semibold text-green-800">Buyer Name</label>
                <p className="text-lg font-bold text-gray-900">{deal.buyer?.buyer_name || deal.users.name}</p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <label className="text-sm font-semibold text-blue-800">Company Name</label>
                <p className="text-lg font-bold text-gray-900">{deal.buyer?.company_name}</p>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <label className="text-sm font-semibold text-purple-800">Email</label>
                <p className="text-lg font-bold text-gray-900">{deal.users.email}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <label className="text-sm font-semibold text-orange-800 flex items-center">
                  <Phone className="mr-1 h-4 w-4" />
                  Phone Number
                </label>
                <p className="text-lg font-bold text-gray-900">{deal.buyer?.phone_number || 'N/A'}</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <label className="text-sm font-semibold text-green-800 flex items-center">
                  <MessageCircle className="mr-1 h-4 w-4" />
                  WhatsApp Number
                </label>
                <p className="text-lg font-bold text-gray-900">{deal.buyer?.whatsapp_number || 'N/A'}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <label className="text-sm font-semibold text-gray-800 flex items-center">
                  <LocationIcon className="mr-1 h-4 w-4" />
                  Address
                </label>
                <p className="text-lg font-bold text-gray-900">{deal.buyer?.address || 'N/A'}</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <label className="text-sm font-semibold text-yellow-800">GST Number</label>
              <p className="text-lg font-bold text-gray-900">{deal.buyer?.gst_number || 'N/A'}</p>
            </div>
            
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
              <label className="text-sm font-semibold text-indigo-800">Scrap Category</label>
              <p className="text-lg font-bold text-gray-900">{deal.buyer?.scrap_category || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <span className={`px-4 py-2 rounded-full font-bold ${
              deal.buyer?.is_approved ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {deal.buyer?.is_approved ? '✓ Approved' : '⏳ Pending Approval'}
            </span>
            
            <span className={`px-4 py-2 rounded-full font-bold ${
              deal.buyer?.membership_paid ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {deal.buyer?.membership_paid ? '💎 Paid Member' : '🆓 Free Member'}
            </span>
          </div>
          
          {deal.buyer?.gst_certificate_url && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <label className="text-sm font-semibold text-blue-800">GST Certificate</label>
              <a 
                href={deal.buyer.gst_certificate_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-blue-600 hover:text-blue-800 font-medium mt-2"
              >
                <ExternalLink className="mr-1 h-4 w-4" />
                View Certificate
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const PostModal = ({ deal, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Package className="mr-2 h-6 w-6" />
            Post Details
          </h2>
          <button onClick={onClose} className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Images */}
          {deal.posts.images && deal.posts.images.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="text-sm font-semibold text-gray-800 mb-3 block">Post Images</label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {deal.posts.images.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`Post image ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg border shadow-md hover:shadow-lg transition-shadow"
                  />
                ))}
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <label className="text-sm font-semibold text-blue-800">Material Type</label>
                <p className="text-xl font-bold text-gray-900">{deal.posts.material_type}</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <label className="text-sm font-semibold text-green-800">Price</label>
                <p className="text-2xl font-bold text-green-600">{formatPrice(deal.posts.price)}</p>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <label className="text-sm font-semibold text-purple-800">Quantity</label>
                <p className="text-lg font-bold text-gray-900">{getQuantityDisplay(deal)}</p>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <label className="text-sm font-semibold text-orange-800 flex items-center">
                  <LocationIcon className="mr-1 h-4 w-4" />
                  Location
                </label>
                <p className="text-lg font-bold text-gray-900 capitalize">{deal.posts.location}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <label className="text-sm font-semibold text-gray-800 flex items-center">
                  <Building2 className="mr-1 h-4 w-4" />
                  Company Name
                </label>
                <p className="text-lg font-bold text-gray-900">{deal.posts.company_name}</p>
              </div>
              
              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <label className="text-sm font-semibold text-indigo-800 flex items-center">
                  <Phone className="mr-1 h-4 w-4" />
                  Seller Contact
                </label>
                <p className="text-lg font-bold text-gray-900">{deal.posts.contact_number}</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <label className="text-sm font-semibold text-green-800 flex items-center">
                  <MessageCircle className="mr-1 h-4 w-4" />
                  Seller WhatsApp
                </label>
                <p className="text-lg font-bold text-gray-900">{deal.posts.whatsapp_number}</p>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <label className="text-sm font-semibold text-yellow-800 flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  Posted Date
                </label>
                <p className="text-lg font-bold text-gray-900">{formatDate(deal.posts.created_at)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <label className="text-sm font-semibold text-gray-800">Description</label>
            <p className="text-gray-900 mt-2 leading-relaxed">{deal.posts.description}</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <span className={`px-4 py-2 rounded-full font-bold ${
              deal.posts.is_approved ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {deal.posts.is_approved ? '✓ Approved' : '⏳ Pending Approval'}
            </span>
            
            {deal.posts.gst_included && (
              <span className="px-4 py-2 rounded-full font-bold bg-blue-100 text-blue-800">
                📋 GST Included
              </span>
            )}
            
            {deal.posts.delivery_available && (
              <span className="px-4 py-2 rounded-full font-bold bg-purple-100 text-purple-800">
                🚚 Delivery Available
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

 return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-4 space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                <span className="bg-gradient-to-r from-orange-400 to-yellow-500 text-white px-4 py-2 rounded-xl inline-block mr-3 shadow-lg">
                  Deal
                </span>
                Management
              </h1>
              <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full font-bold shadow-md">
                {filteredDeals.length} Deals
              </div>
            </div>

            {/* Filters */}
            {/* <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search deals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Roles</option>
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
              </select>
            </div> */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Desktop Table */}
        <div className="hidden xl:block bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-orange-500 to-yellow-500">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                    Deal Info
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                    Post Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                    Buyer Information
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                    Seller Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                    Buyer Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredDeals.map((deal, index) => {
                  return (
                    <tr key={deal.id} className={`hover:bg-gray-50 transition-colors duration-200 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                    }`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col space-y-2">
                          <div className="flex items-center">
                            <div className="bg-orange-100 p-2 rounded-lg mr-3">
                              <Calendar className="h-4 w-4 text-orange-600" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900">
                                Deal #{deal.id}
                              </div>
                              <div className="text-xs text-gray-500">
                                {formatDate(deal.created_at)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col space-y-2">
                          <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded-lg mr-3">
                              <Package className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900 truncate max-w-32">
                                {deal.posts.material_type}
                              </div>
                              <div className="text-xs text-gray-500">
                                {formatPrice(deal.posts.price)}
                              </div>
                              <div className="text-xs text-blue-500 capitalize">
                                {deal.posts.location}
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-1">
                            {deal.posts.is_approved && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                ✓ Approved
                              </span>
                            )}
                            {deal.posts.delivery_available && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                🚚 Delivery
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col space-y-2">
                          <div className="flex items-center">
                            <div className="bg-green-100 p-2 rounded-lg mr-3">
                              <User className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900">
                                {deal.buyer?.buyer_name || deal.users.name}
                              </div>
                              <div className="text-xs text-gray-500">
                                {deal.buyer?.company_name}
                              </div>
                              <div className="text-xs text-blue-500">
                                {deal.users.role}
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-1">
                            {deal.buyer?.is_approved && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                ✓ Verified
                              </span>
                            )}
                            {deal.buyer?.membership_paid && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                💎 Premium
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center text-sm text-gray-900">
                            <Phone className="h-3 w-3 text-gray-400 mr-2" />
                            {deal.posts.contact_number}
                          </div>
                          <div className="flex items-center text-sm text-gray-900">
                            <MessageCircle className="h-3 w-3 text-green-500 mr-2" />
                            {deal.posts.whatsapp_number}
                          </div>
                          <div className="flex items-center text-sm text-gray-900">
                            <Building className="h-3 w-3 text-blue-500 mr-2" />
                            <span className="truncate max-w-24">{deal.posts.company_name}</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center text-sm text-gray-900">
                            <Phone className="h-3 w-3 text-gray-400 mr-2" />
                            {deal.buyer?.phone_number || 'N/A'}
                          </div>
                          <div className="flex items-center text-sm text-gray-900">
                            <MessageCircle className="h-3 w-3 text-green-500 mr-2" />
                            {deal.buyer?.whatsapp_number || 'N/A'}
                          </div>
                          <div className="flex items-center text-sm text-gray-900">
                            <Mail className="h-3 w-3 text-red-500 mr-2" />
                            <span className="truncate max-w-24">{deal.users.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => openModal(deal, 'buyer')}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-200 flex items-center"
                          >
                            <User className="h-3 w-3 mr-1" />
                            Buyer
                          </button>
                          <button
                            onClick={() => openModal(deal, 'post')}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-200 flex items-center"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            Post
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="xl:hidden space-y-6">
          {filteredDeals.map((deal) => (
            <div key={deal.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-orange-400 to-yellow-500 px-6 py-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">
                    Deal #{deal.id}
                  </h3>
                  <div className="text-sm text-white opacity-90">
                    {formatDate(deal.created_at)}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Post Information */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    <Package className="mr-2 h-4 w-4" />
                    Post Details
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Material:</span>
                      <p className="font-semibold text-gray-900">{deal.posts.material_type}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Price:</span>
                      <p className="font-semibold text-green-600">{formatPrice(deal.posts.price)}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Location:</span>
                      <p className="font-semibold text-gray-900 capitalize">{deal.posts.location}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Company:</span>
                      <p className="font-semibold text-gray-900">{deal.posts.company_name}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {deal.posts.is_approved && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        ✓ Approved
                      </span>
                    )}
                    {deal.posts.delivery_available && (
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                        🚚 Delivery Available
                      </span>
                    )}
                    {deal.posts.gst_included && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        📋 GST Included
                      </span>
                    )}
                  </div>
                </div>

                {/* Buyer Information */}
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h4 className="font-bold text-green-800 mb-3 flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    Buyer Information
                  </h4>
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <p className="font-semibold text-gray-900">{deal.buyer?.buyer_name || deal.users.name}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Company:</span>
                      <p className="font-semibold text-gray-900">{deal.buyer?.company_name}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <p className="font-semibold text-gray-900">{deal.users.email}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {deal.buyer?.is_approved && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        ✓ Verified
                      </span>
                    )}
                    {deal.buyer?.membership_paid && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                        💎 Premium Member
                      </span>
                    )}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <h5 className="font-bold text-orange-800 mb-2">Seller Contact</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 text-gray-400 mr-2" />
                        {deal.posts.contact_number}
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="h-3 w-3 text-green-500 mr-2" />
                        {deal.posts.whatsapp_number}
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <h5 className="font-bold text-purple-800 mb-2">Buyer Contact</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 text-gray-400 mr-2" />
                        {deal.buyer?.phone_number || 'N/A'}
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="h-3 w-3 text-green-500 mr-2" />
                        {deal.buyer?.whatsapp_number || 'N/A'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => openModal(deal, 'buyer')}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center"
                  >
                    <User className="h-4 w-4 mr-2" />
                    View Buyer Details
                  </button>
                  <button
                    onClick={() => openModal(deal, 'post')}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Post Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDeals.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Deals Found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or filters to find what you're looking for.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedModal && modalType === 'buyer' && (
        <BuyerModal deal={selectedModal} onClose={closeModal} />
      )}
      
      {selectedModal && modalType === 'post' && (
        <PostModal deal={selectedModal} onClose={closeModal} />
      )}
    </div>
  );
};

export default DealWithUsPage;