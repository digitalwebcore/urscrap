'use client';

import React, { useState } from 'react';

const SubscriptionPlans = () => {
    const [hoveredPlan, setHoveredPlan] = useState(null);

    const subscriptionPlans = [
        {
            id: 'basic',
            name: 'Basic Plan',
            price: process.env.NEXT_PUBLIC_BASIC_PLAN_PRICE,
            duration: '3 months',
            features: [
                'List up to 50 products',
                'Basic analytics',
                'Email support',
                'Standard listing visibility'
            ],
            color: 'bg-blue-200',
            popular: false
        },
        {
            id: 'premium',
            name: 'Premium Plan',
            price: process.env.NEXT_PUBLIC_PREMIUM_PLAN_PRICE,
            duration: '6 months',
            features: [
                'List up to 200 products',
                'Advanced analytics',
                'Priority support',
                'Featured listing badge',
                'Custom business profile'
            ],
            color: 'bg-green-200',
            popular: true
        },
        {
            id: 'enterprise',
            name: 'Enterprise Plan',
            price: process.env.NEXT_PUBLIC_ENTERPRISE_PLAN_PRICE,
            duration: '12 months',
            features: [
                'Unlimited product listings',
                'Premium analytics dashboard',
                '24/7 phone support',
                'Top listing priority',
                'Dedicated account manager',
                'Custom branding options'
            ],
            color: 'bg-purple-200',
            popular: false
        }
    ];

    const handlePlanSelect = (planId) => {
        // Handle plan selection - you can redirect to payment page or open modal
        console.log('Selected plan:', planId);
        // Example: router.push(`/checkout?plan=${planId}`);
    };

    const getColorClasses = (plan) => {
        switch (plan.id) {
            case 'basic':
                return {
                    bg: 'bg-blue-50',
                    border: 'border-blue-200',
                    button: 'bg-blue-600 hover:bg-blue-700',
                    accent: 'text-blue-600',
                    popular: 'bg-blue-600'
                };
            case 'premium':
                return {
                    bg: 'bg-green-50',
                    border: 'border-green-200',
                    button: 'bg-green-600 hover:bg-green-700',
                    accent: 'text-green-600',
                    popular: 'bg-green-600'
                };
            case 'enterprise':
                return {
                    bg: 'bg-purple-50',
                    border: 'border-purple-200',
                    button: 'bg-purple-600 hover:bg-purple-700',
                    accent: 'text-purple-600',
                    popular: 'bg-purple-600'
                };
            default:
                return {
                    bg: 'bg-gray-50',
                    border: 'border-gray-200',
                    button: 'bg-gray-600 hover:bg-gray-700',
                    accent: 'text-gray-600',
                    popular: 'bg-gray-600'
                };
        }
    };

    return (
        <section className="py-8 bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Choose Your Perfect Plan
                    </h2>
                    <p className="text-base text-gray-600 max-w-2xl mx-auto">
                        Select the subscription plan that best fits your business needs. 
                        All plans include our core features with varying limits and premium add-ons.
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                    {subscriptionPlans.map((plan) => {
                        const colors = getColorClasses(plan);
                        const isHovered = hoveredPlan === plan.id;
                        const isPopular = plan.popular;

                        return (
                            <div
                                key={plan.id}
                                className={`relative rounded-xl shadow-md transition-all duration-300 transform ${
                                    isHovered ? 'scale-105 shadow-lg' : ''
                                } ${isPopular ? 'ring-2 ring-opacity-50 ' + colors.popular.replace('bg-', 'ring-') : ''}`}
                                onMouseEnter={() => setHoveredPlan(plan.id)}
                                onMouseLeave={() => setHoveredPlan(null)}
                            >
                                {/* Popular Badge */}
                                {isPopular && (
                                    <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 ${colors.popular} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                                        Most Popular
                                    </div>
                                )}

                                <div className={`${colors.bg} ${colors.border} border rounded-xl p-4 h-full flex flex-col`}>
                                    {/* Plan Header */}
                                    <div className="text-center mb-4">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                                            {plan.name}
                                        </h3>
                                        <div className="flex items-center justify-center mb-1">
                                            <span className="text-2xl font-bold text-gray-900">
                                                ₹{plan.price}
                                            </span>
                                            <span className="text-gray-600 ml-1 text-sm">
                                                / {plan.duration}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-xs">
                                            Billed every {plan.duration}
                                        </p>
                                    </div>

                                    {/* Features List */}
                                    <div className="flex-grow mb-4">
                                        <ul className="space-y-2">
                                            {plan.features.map((feature, index) => (
                                                <li key={index} className="flex items-start">
                                                    <svg 
                                                        className={`w-4 h-4 ${colors.accent} mt-0.5 mr-2 flex-shrink-0`}
                                                        fill="currentColor" 
                                                        viewBox="0 0 20 20"
                                                    >
                                                        <path 
                                                            fillRule="evenodd" 
                                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                                                            clipRule="evenodd" 
                                                        />
                                                    </svg>
                                                    <span className="text-gray-700 text-sm">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* CTA Button */}
                                    {/* <button
                                        onClick={() => handlePlanSelect(plan.id)}
                                        className={`w-full ${colors.button} text-white font-semibold py-2 px-4 rounded-md transition-all duration-200 transform ${
                                            isHovered ? 'scale-105' : ''
                                        } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-opacity-50 text-sm`}
                                    >
                                        {isPopular ? 'Get Started' : 'Choose Plan'}
                                    </button> */}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* FAQ or Additional Info */}
                <div className="mt-8 bg-white rounded-lg p-4 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                        <div>
                            <div className="text-2xl mb-2">🔒</div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-1">Secure & Reliable</h4>
                            <p className="text-gray-600 text-xs">Your data is protected with enterprise-grade security</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">📈</div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-1">Scale as You Grow</h4>
                            <p className="text-gray-600 text-xs">Upgrade or downgrade your plan anytime</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">🎯</div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-1">24/7 Support</h4>
                            <p className="text-gray-600 text-xs">Get help whenever you need it from our expert team</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SubscriptionPlans;