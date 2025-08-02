import React from 'react';

const MapComponent = () => {
    // Replace these coordinates with your actual location
    const latitude = 40.7128;
    const longitude = -74.0060;
    const address = "4, Near Shreeji Complex, Railnagar Main Road, Railnagar-2, Rajkot-360001 ";

    // Google Maps iframe URL
    const googleMapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.5273!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMjEuNiJX!5e0!3m2!1sen!2sus!4v1627846261234!5m2!1sen!2sus`;

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-white">
            {/* Map Section */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border">
                <div className="h-64 sm:h-80 lg:h-96 w-full">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29529.998347668654!2d70.76333665971694!3d22.306390806389945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c955c3d95293%3A0x7c364bd10b5a85cb!2sShreeji%20Residency!5e0!3m2!1sen!2sin!4v1752212972535!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen="" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>

            {/* Location Info */}
            <div className="mt-4 sm:mt-6 p-4 sm:p-6 bg-gray-50 rounded-xl">
                <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                    <div className="bg-gradient-to-br from-[#eea62b] to-yellow-400 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <div className="flex-1 w-full sm:w-auto">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Our Location</h3>
                        <p className="text-gray-600 mb-3 text-sm sm:text-base">{address}</p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-4 py-2 bg-[#eea62b] text-black rounded-full hover:bg-yellow-400 transition font-medium text-sm"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                </svg>
                                Get Directions
                            </a>
                            <a
                                href={`https://www.google.com/maps/place/${latitude},${longitude}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-4 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition font-medium text-sm"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                View on Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapComponent;