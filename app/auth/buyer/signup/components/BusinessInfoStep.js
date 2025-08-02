'use client'

import { useState } from 'react';
import { IoPersonOutline, IoPhonePortraitOutline, IoBusiness } from 'react-icons/io5';
import { FiUpload, FiX, FiFile } from 'react-icons/fi';
import { MdLocationOn, MdNumbers } from 'react-icons/md';
import { CldUploadWidget } from 'next-cloudinary';

export default function BusinessInfoStep({ 
    form, 
    handleChange, 
    handleNextStep, 
    handlePrevStep,
    scrapCategories 
}) {
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');

    const uploadToCloudinary = async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
        formData.append('folder', 'gst_certificates');
        formData.append('tags', 'gst,certificate,business');

        try {
            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
                {
                    method: 'POST',
                    body: formData,
                }
            );

            if (!response.ok) {
                throw new Error('Upload failed');
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Upload error:', error);
            throw error;
        }
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Validate file
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
        if (!allowedTypes.includes(file.type)) {
            setUploadError('Please select a valid file (JPG, PNG, or PDF)');
            return;
        }

        if (file.size > 10 * 1024 * 1024) { // 10MB
            setUploadError('File size must be less than 10MB');
            return;
        }

        setIsUploading(true);
        setUploadError('');

        try {
            const result = await uploadToCloudinary(file);
            
            const syntheticEvent = {
                target: {
                    name: 'gstCertificate',
                    value: result.secure_url
                }
            };
            handleChange(syntheticEvent);
        } catch (error) {
            setUploadError('Upload failed. Please try again.');
        } finally {
            setIsUploading(false);
        }
    };


    const handleGstCertificateUpload = (result) => {
        if (result.event === 'success') {
            // Create a synthetic event to match the expected format
            const syntheticEvent = {
                target: {
                    name: 'gstCertificate',
                    value: {
                        url: result.info.secure_url,
                        publicId: result.info.public_id,
                        originalName: result.info.original_filename,
                        format: result.info.format,
                        size: result.info.bytes
                    }
                }
            };
            handleChange(syntheticEvent);
        }
    };

    const removeGstCertificate = () => {
        const syntheticEvent = {
            target: {
                name: 'gstCertificate',
                value: null
            }
        };
        handleChange(syntheticEvent);
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-8 text-left">
                <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block mr-2">Business</span>
                Information
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IoBusiness className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="companyName"
                            type="text"
                            required
                            value={form.companyName}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="Enter company name"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IoPersonOutline className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="sellerName"
                            type="text"
                            required
                            value={form.sellerName}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="Contact person name"
                        />
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Address</label>
                <div className="relative">
                    <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
                        <MdLocationOn className="h-5 w-5 text-[#eea62b] mt-1" />
                    </div>
                    <textarea
                        name="address"
                        required
                        value={form.address}
                        onChange={handleChange}
                        rows={3}
                        className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200 resize-none"
                        placeholder="Enter complete business address"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">GST Number</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MdNumbers className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="gstNumber"
                            type="text"
                            required
                            value={form.gstNumber}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200 uppercase"
                            placeholder="GST Number"
                            maxLength={15}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Scrap Category</label>
                    <select
                        name="scrapCategory"
                        value={form.scrapCategory}
                        onChange={handleChange}
                        className="block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                    >
                        <option value="">Select category</option>
                        {scrapCategories.map((category) => (
                            <option key={category.id} value={category.name}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IoPhonePortraitOutline className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="phoneNumber"
                            type="tel"
                            required
                            value={form.phoneNumber}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="Phone number"
                            maxLength={10}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Number (Optional)</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IoPhonePortraitOutline className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="whatsappNumber"
                            type="tel"
                            value={form.whatsappNumber}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="WhatsApp number"
                            maxLength={10}
                        />
                    </div>
                </div>
            </div>

            <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    GST Certificate (Optional)
                </label>
                
                {/* Show uploaded certificate if exists */}
                {form.gstCertificate && (
                    <div className="mb-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <FiFile className="h-8 w-8 text-[#eea62b]" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">
                                        {form.gstCertificate.originalName || 'GST Certificate'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {form.gstCertificate.format?.toUpperCase()} • 
                                        {form.gstCertificate.size ? 
                                            ` ${Math.round(form.gstCertificate.size / 1024)} KB` : 
                                            ' Uploaded'
                                        }
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={removeGstCertificate}
                                className="p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                title="Remove certificate"
                            >
                                <FiX className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Custom upload input */}
                <div className="relative">
                    <input
                        type="file"
                        id="gst-certificate-upload"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileUpload}
                        disabled={isUploading}
                        className="hidden"
                    />
                    <label
                        htmlFor="gst-certificate-upload"
                        className="relative cursor-pointer border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-yellow-50 hover:border-[#eea62b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed block"
                    >
                        <div className="flex flex-col items-center justify-center space-y-2">
                            {isUploading ? (
                                <>
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                                    <p className="text-sm text-gray-500">Uploading...</p>
                                </>
                            ) : (
                                <>
                                    <FiUpload className="h-8 w-8 text-[#eea62b]" />
                                    <p className="text-sm font-medium text-gray-900">
                                        {form.gstCertificate ? 'Replace Certificate' : 'Upload GST Certificate'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        PDF, JPG, PNG up to 10MB
                                    </p>
                                </>
                            )}
                        </div>
                    </label>
                </div>

                {/* Error message */}
                {uploadError && (
                    <p className="mt-2 text-sm text-red-600">{uploadError}</p>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
                >
                    Previous
                </button>
                <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 bg-[#eea62b] hover:bg-[#eea62b] text-white font-medium py-3 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}