'use client'
import React, { useState, useEffect } from 'react';
import { Plus, X, Upload, AlertCircle, CheckCircle, Loader2, Building2, MapPin, Package, FileText, Phone, MessageCircle, DollarSign, Truck, Receipt } from 'lucide-react';
import { CldUploadWidget, CldImage } from 'next-cloudinary';

const PostForm = ({ post = null, onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState({
    company_name: '',
    location: '',
    material_location: '',
    description: '',
    material_type: '',
    quantityValue: '',
    quantityUnit: '',
    images: [],
    delivery_available: false,
    contact_number: '',
    whatsapp_number: '',
    price: '',
    gst_included: false
  });

  const [errors, setErrors] = useState({});
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (post) {
      setFormData({
        company_name: post.company_name || '',
        location: post.location || '',
        description: post.description || '',
        material_type: post.material_type || '',
        quantityValue: post.quantityValue || '',
        quantityUnit: post.quantityUnit || '',
        images: post.images || [],
        delivery_available: post.delivery_available || false,
        contact_number: post.contact_number || '',
        whatsapp_number: post.whatsapp_number || '',
        price: post.price?.toString() || '',
        gst_included: post.gst_included || false,
        material_location: post.material_location || ''
      });
    }
  }, [post]);

  // const materialTypes = [
  //   'Metal Scrap',
  //   'Paper Scrap',
  //   'Plastic Scrap',
  //   'Electronic Scrap',
  //   'Textile Scrap',
  //   'Glass Scrap',
  //   'Rubber Scrap',
  //   'Wood Scrap',
  //   'Other'
  // ];

  const [scrapCategories, setScrapCategories] = useState([]);

    useEffect(()=>{
        const fetchScrapCategories = async () => {
            try {
                const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/material');
                if (!response.ok) {
                    throw new Error('Failed to fetch scrap categories');
                }
                const data = await response.json();
                console.log(data,'this is data')
                setScrapCategories(data);
            } catch (error) {
                console.error('Error fetching scrap categories:', error);
                setErrors('Failed to load scrap categories. Please try again later.');
            }
        };

        fetchScrapCategories();
    },[])


  const validateForm = () => {
    const newErrors = {};

    if (!formData.company_name.trim()) newErrors.company_name = 'Company name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.material_type) newErrors.material_type = 'Material type is required';
    if (!formData.quantityValue.trim()) newErrors.quantity = 'Quantity is required';
    if (!formData.quantityUnit.trim()) newErrors.quantity = 'Quantity is required';
    if (!formData.contact_number.trim()) newErrors.contact_number = 'Contact number is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';

    // Phone number validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (formData.contact_number && !phoneRegex.test(formData.contact_number)) {
      newErrors.contact_number = 'Enter valid 10-digit mobile number';
    }

    if (formData.whatsapp_number && !phoneRegex.test(formData.whatsapp_number)) {
      newErrors.whatsapp_number = 'Enter valid 10-digit WhatsApp number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageUploadSuccess = (result) => {
    console.log('Upload successful:', result);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, result.info.secure_url]
    }));
    setIsUploading(false);
  };

  const handleImageUploadError = (error) => {
    console.error('Upload error:', error);
    setIsUploading(false);
    setErrors(prev => ({
      ...prev,
      images: 'Failed to upload image. Please try again.'
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
    // Clear image error if it exists
    if (errors.images) {
      setErrors(prev => ({ ...prev, images: '' }));
    }
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#eea62b] to-yellow-400 p-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-black mb-3">
          {post ? 'Edit' : 'Create'} Post
        </h2>
        <p className="text-black text-lg font-semibold opacity-90">
          Fill in the details about your scrap material
        </p>
      </div>

      <div className="p-8 space-y-8">
        {/* Company Info Section */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-[#eea62b] to-yellow-400 p-3 rounded-full mr-4">
              <Building2 className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Company Information</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Company Name *
              </label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                className={`w-full px-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.company_name ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
                placeholder="Enter company name"
              />
              {errors.company_name && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.company_name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.location ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  placeholder="City, State"
                />
              </div>
              {errors.location && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.location}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Material Details Section */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-full mr-4">
              <Package className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Material Details</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Material Type *
              </label>
              <select
                name="material_type"
                value={formData.material_type}
                onChange={handleInputChange}
                className={`w-full px-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white transition-all duration-200 ${errors.material_type ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
              >
                <option value="">Select material type</option>
                {scrapCategories.map(type => (
                  <option key={type.id} value={type.name} defaultValue={formData.material_type} >{type.name}</option>
                ))}
              </select>
              {errors.material_type && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.material_type}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Quantity *
              </label>
              <div className="flex gap-3">
                {/* Number Input */}
                <div className="flex-1">
                  <input
                    type="number"
                    name="quantityValue"
                    value={formData.quantityValue}
                    onChange={handleInputChange}
                    className={`w-full px-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.quantity ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    placeholder="Enter quantity"
                    min="0"
                    step="0.01"
                  />
                </div>

                {/* Unit Select */}
                <div className="w-32">
                  <select
                    name="quantityUnit"
                    value={formData.quantityUnit}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white transition-all duration-200 ${errors.quantity ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <option value="kg">kg</option>
                    <option value="tons">tons</option>
                  </select>
                </div>
              </div>

              {errors.quantity && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.quantity}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <label className="block text-sm font-bold text-gray-700 mb-3">
              Description *
            </label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className={`w-full pl-12 pr-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 resize-none ${errors.description ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                  }`}
                placeholder="Describe the material condition, specifications, etc."
              />
            </div>
            {errors.description && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.description}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">
              Material Location*
            </label>
            <input
              type="text"
              name="material_location"
              value={formData.material_location}
              onChange={handleInputChange}
              className={`w-full px-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.quantity ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                }`}
              placeholder="e.g., Navi Mumbai, Maharashtra"
            />
            {errors.material_location && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.material_location}
              </p>
            )}
          </div>
        </div>

        {/* Images Upload Section */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-3 rounded-full mr-4">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Upload Images ({formData.images.length}/5)</h3>
          </div>

          <p className="text-gray-700 mb-6 font-medium">
            Upload up to 5 high-quality images of your scrap material to attract more buyers
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {/* Display uploaded images */}
            {formData.images.map((url, index) => (
              <div key={index} className="relative group">
                <CldImage
                  src={url}
                  alt={`Scrap material ${index + 1}`}
                  width="150"
                  height="150"
                  crop="fill"
                  className="w-full h-32 object-cover rounded-xl border-2 border-gray-200 shadow-md transition-all duration-200 group-hover:shadow-lg"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-110"
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}

            {/* Upload button - only show if less than 5 images */}
            {formData.images.length < 5 && (
              <CldUploadWidget
                uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                onSuccess={handleImageUploadSuccess}
                onError={handleImageUploadError}
                onOpen={() => setIsUploading(true)}
                onClose={() => setIsUploading(false)}
                options={{
                  multiple: true,
                  maxFiles: 5 - formData.images.length,
                  resourceType: 'image',
                  clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp'],
                  maxFileSize: 10000000, // 10MB
                  folder: 'scrap_materials', // Organize uploads in folders
                  tags: ['scrap', 'material', 'marketplace'],
                  transformation: [
                    { quality: 'auto', fetch_format: 'auto' }
                  ]
                }}
              >
                {({ open }) => (
                  <button
                    type="button"
                    onClick={() => open()}
                    disabled={isUploading}
                    className="w-full h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-500 hover:bg-white hover:border-[#eea62b] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-white/50 backdrop-blur-sm"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="animate-spin w-8 h-8 text-[#eea62b]" />
                        <span className="text-sm mt-2 text-[#eea62b] font-medium">Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-8 h-8" />
                        <span className="text-sm mt-2 font-medium">Upload Image</span>
                        <span className="text-xs text-gray-400">JPG, PNG, WebP</span>
                      </>
                    )}
                  </button>
                )}
              </CldUploadWidget>
            )}
          </div>

          {/* Upload instructions */}
          {formData.images.length === 0 && (
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-sm text-blue-800 font-medium">
                💡 <strong>Tip:</strong> High-quality images increase your chances of selling.
                Include close-ups of the material condition and overall quantity shots.
              </p>
            </div>
          )}

          {formData.images.length === 5 && (
            <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
              <p className="text-sm text-green-800 font-medium">
                ✅ Maximum images uploaded. You can remove any image to upload a different one.
              </p>
            </div>
          )}

          {errors.images && (
            <p className="text-red-500 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.images}
            </p>
          )}
        </div>

        {/* Contact & Price Section */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-3 rounded-full mr-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Contact & Pricing</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Contact Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  name="contact_number"
                  value={formData.contact_number}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.contact_number ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  placeholder="10-digit mobile number"
                />
              </div>
              {errors.contact_number && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.contact_number}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                WhatsApp Number
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  name="whatsapp_number"
                  value={formData.whatsapp_number}
                  onChange={handleInputChange}
                  className={`w-full pl-12 pr-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.whatsapp_number ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  placeholder="10-digit WhatsApp number"
                />
              </div>
              {errors.whatsapp_number && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.whatsapp_number}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Price (₹) *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  step="0.01"
                  min="0"
                  className={`w-full pl-12 pr-5 py-4 border-2 rounded-xl focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none text-lg font-medium bg-white placeholder-gray-400 transition-all duration-200 ${errors.price ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  placeholder="Enter price"
                />
              </div>
              {errors.price && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.price}
                </p>
              )}
            </div>
          </div>

          {/* Checkboxes */}
          <div className="flex flex-wrap gap-8 mt-6">
            <label className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                name="delivery_available"
                checked={formData.delivery_available}
                onChange={handleInputChange}
                className="w-5 h-5 text-[#eea62b] border-gray-300 rounded focus:ring-[#eea62b] focus:ring-2 transition-all duration-200"
              />
              <div className="flex items-center ml-3">
                <Truck className="w-5 h-5 text-gray-600 mr-2 group-hover:text-[#eea62b] transition-colors duration-200" />
                <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-200">Delivery Available</span>
              </div>
            </label>

            <label className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                name="gst_included"
                checked={formData.gst_included}
                onChange={handleInputChange}
                className="w-5 h-5 text-[#eea62b] border-gray-300 rounded focus:ring-[#eea62b] focus:ring-2 transition-all duration-200"
              />
              <div className="flex items-center ml-3">
                <Receipt className="w-5 h-5 text-gray-600 mr-2 group-hover:text-[#eea62b] transition-colors duration-200" />
                <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-200">GST Included</span>
              </div>
            </label>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || isUploading}
            className="flex-1 bg-gradient-to-r from-[#eea62b] to-yellow-400 text-black py-4 px-8 rounded-xl hover:from-yellow-400 hover:to-[#eea62b] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-3 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle className="w-6 h-6 mr-2" />
                {post ? 'Update Post' : 'Create Post'}
              </>
            )}
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isUploading}
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 transition-all duration-200 font-bold text-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostForm;