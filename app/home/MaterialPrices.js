'use client';

import React, { useState, useEffect } from 'react';

const MaterialPrices = () => {
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMaterials = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/material-price`, {
                    cache: 'no-store'
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch material prices');
                }

                const data = await response.json();
                setMaterials(data.data || []);
            } catch (err) {
                setError(err.message);
                console.error('Error fetching materials:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMaterials();
    }, []);

    if (loading) {
        return (
            <section className="py-16 bg-gray-50">
                <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Current Material Prices</h2>
                        <p className="text-gray-600">Real-time pricing for all materials</p>
                    </div>
                    <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#eea62b]"></div>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="py-16 bg-gray-50">
                <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Current Material Prices</h2>
                        <p className="text-red-600 mb-4">Unable to load material prices</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-[#eea62b] text-black rounded-lg hover:bg-[#d4941f] transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-gray-50 md:w-1/2">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Current Material Prices</h2>
                    <p className="text-gray-600">Get the best rates for your scrap materials</p>
                    <div className="w-24 h-1 bg-[#eea62b] mx-auto mt-4 rounded-full"></div>
                </div>

                {materials.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">📋</div>
                        <h3 className="text-xl font-medium text-gray-900 mb-2">No Materials Available</h3>
                        <p className="text-gray-600">Material prices will be displayed here once available.</p>
                    </div>
                ) : (
                    <>
                        {/* Desktop Scrollable Table View */}
                        <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                            {/* Fixed Header */}
                            <div className="bg-gradient-to-r from-[#eea62b] to-[#d4941f]">
                                <div className="flex">
                                    <div className="flex-1 px-6 py-4">
                                        <h3 className="text-sm font-semibold text-black uppercase tracking-wider text-left">
                                            Material Name
                                        </h3>
                                    </div>
                                    <div className="w-32 px-6 py-4">
                                        <h3 className="text-sm font-semibold text-black uppercase tracking-wider text-right">
                                            Price (₹/kg)
                                        </h3>
                                    </div>
                                </div>
                            </div>

                            {/* Scrollable Content - Shows 3-4 rows at a time */}
                            <div className="max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                                <div className="divide-y divide-gray-200">
                                    {materials.map((material, index) => (
                                        <div
                                            key={material.id || index}
                                            className="flex hover:bg-gray-50 transition-colors duration-150"
                                        >
                                            <div className="flex-1 px-6 py-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-[#eea62b] to-[#d4941f] rounded-lg flex items-center justify-center">
                                                        <span className="text-black font-bold text-sm">
                                                            {material.name ? material.name.charAt(0).toUpperCase() : 'M'}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {material.name || 'Unknown Material'}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            Scrap Material
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-32 px-6 py-4 text-right">
                                                <div className="text-lg font-bold text-[#0f4659]">
                                                    ₹{material.price ? material.price.toFixed(2) : '0.00'}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Per kilogram
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Mobile Scrollable Card View */}
                        <div className="md:hidden">
                            {/* Shows 3-4 cards at a time on mobile */}
                            <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 space-y-4 pr-2">
                                {materials.map((material, index) => (
                                    <div
                                        key={material.id || index}
                                        className="bg-white rounded-xl shadow-lg border border-gray-100 p-4"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-12 h-12 bg-gradient-to-br from-[#eea62b] to-[#d4941f] rounded-lg flex items-center justify-center">
                                                    <span className="text-black font-bold text-lg">
                                                        {material.name ? material.name.charAt(0).toUpperCase() : 'M'}
                                                    </span>
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 text-base">
                                                        {material.name || 'Unknown Material'}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">Scrap Material</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xl font-bold text-[#0f4659]">
                                                    ₹{material.price ? material.price.toFixed(2) : '0.00'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    Per kg
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Scroll indicator */}
                        {materials.length > 4 && (
                            <div className="text-center mt-4">
                                <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                                    <span>↕</span>
                                    Scroll to see more materials
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default MaterialPrices;