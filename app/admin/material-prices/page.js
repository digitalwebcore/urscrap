'use client';

import React, { useState, useEffect } from 'react';

const MaterialPricesPage = () => {
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editPrice, setEditPrice] = useState('');
    const [saving, setSaving] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newMaterial, setNewMaterial] = useState({ name: '', price: '' });
    const [adding, setAdding] = useState(false);
    const [deleting, setDeleting] = useState(null);

    const fetchMaterials = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/material-price`, {
                cache: 'no-store'
            });
            if (!res.ok) {
                throw new Error('Failed to fetch material prices');
            }
            const data = await res.json();
            setMaterials(data.data);
        } catch (error) {
            console.error('Error fetching materials:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (material) => {
        setEditingId(material.id);
        setEditPrice(material.price?.toString() || '');
    };

    const handleSave = async (materialId) => {
        setSaving(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/material-price`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: materialId,
                    price: parseFloat(editPrice)
                })
            });

            if (!res.ok) {
                throw new Error('Failed to update price');
            }

            // Update local state
            setMaterials(materials.map(material => 
                material.id === materialId 
                    ? { ...material, price: parseFloat(editPrice) }
                    : material
            ));

            setEditingId(null);
            setEditPrice('');
        } catch (error) {
            console.error('Error saving price:', error);
            alert('Failed to save price. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditPrice('');
    };

    const handleAddMaterial = async () => {
        if (!newMaterial.name.trim() || !newMaterial.price) {
            alert('Please fill in all fields');
            return;
        }

        setAdding(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/material-price`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: newMaterial.name.trim(),
                    price: parseFloat(newMaterial.price)
                })
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to add material');
            }

            const data = await res.json();
            setMaterials([...materials, data.data]);
            setNewMaterial({ name: '', price: '' });
            setShowAddForm(false);
        } catch (error) {
            console.error('Error adding material:', error);
            alert(error.message || 'Failed to add material. Please try again.');
        } finally {
            setAdding(false);
        }
    };

    const handleDeleteMaterial = async (materialId) => {
        if (!confirm('Are you sure you want to delete this material?')) {
            return;
        }

        setDeleting(materialId);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}api/material-price`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id: materialId })
            });

            if (!res.ok) {
                throw new Error('Failed to delete material');
            }

            setMaterials(materials.filter(material => material.id !== materialId));
        } catch (error) {
            console.error('Error deleting material:', error);
            alert('Failed to delete material. Please try again.');
        } finally {
            setDeleting(null);
        }
    };

    const cancelAddForm = () => {
        setShowAddForm(false);
        setNewMaterial({ name: '', price: '' });
    };

    useEffect(() => {
        fetchMaterials();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading materials...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Material Prices</h1>
                        <p className="mt-2 text-gray-600">Manage your material pricing</p>
                    </div>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                        Add Material
                    </button>
                </div>

                {/* Add Material Form */}
                {showAddForm && (
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Material</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Material Name
                                </label>
                                <input
                                    type="text"
                                    value={newMaterial.name}
                                    onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter material name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Price
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                    <input
                                        type="number"
                                        value={newMaterial.price}
                                        onChange={(e) => setNewMaterial({...newMaterial, price: e.target.value})}
                                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="0.00"
                                        step="0.01"
                                        min="0"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex space-x-2 mt-4">
                            <button
                                onClick={handleAddMaterial}
                                disabled={adding || !newMaterial.name.trim() || !newMaterial.price}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                            >
                                {adding ? (
                                    <div className="flex items-center">
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        Adding...
                                    </div>
                                ) : (
                                    'Add Material'
                                )}
                            </button>
                            <button
                                onClick={cancelAddForm}
                                disabled={adding}
                                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {materials.map((material) => (
                        <div key={material.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                                        {material.name}
                                    </h3>
                                    <div className="flex items-center space-x-2">
                                        <div className="flex-shrink-0 w-3 h-3 rounded-full bg-green-400"></div>
                                        <button
                                            onClick={() => handleDeleteMaterial(material.id)}
                                            disabled={deleting === material.id}
                                            className="text-red-600 hover:text-red-800 focus:outline-none disabled:opacity-50"
                                            title="Delete material"
                                        >
                                            {deleting === material.id ? (
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                                            ) : (
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    {editingId === material.id ? (
                                        <div className="space-y-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Price
                                                </label>
                                                <div className="relative">
                                                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                                    <input
                                                        type="number"
                                                        value={editPrice}
                                                        onChange={(e) => setEditPrice(e.target.value)}
                                                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                        placeholder="0.00"
                                                        step="0.01"
                                                        min="0"
                                                        autoFocus
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Current Price</p>
                                            <p className="text-2xl font-bold text-blue-600">
                                                ${material.price ? material.price.toFixed(2) : '0.00'}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex space-x-2">
                                    {editingId === material.id ? (
                                        <>
                                            <button
                                                onClick={() => handleSave(material.id)}
                                                disabled={saving || !editPrice}
                                                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                                            >
                                                {saving ? (
                                                    <div className="flex items-center justify-center">
                                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                                        Saving...
                                                    </div>
                                                ) : (
                                                    'Save'
                                                )}
                                            </button>
                                            <button
                                                onClick={handleCancel}
                                                disabled={saving}
                                                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() => handleEdit(material)}
                                            className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                                        >
                                            Edit Price
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {materials.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">📦</div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No materials found</h3>
                        <p className="text-gray-600">Add some materials to get started.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MaterialPricesPage;