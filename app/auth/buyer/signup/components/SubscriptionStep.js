// components/SubscriptionStep.js
'use client'

import { FiCheck, FiCreditCard } from 'react-icons/fi';
import { MdStar } from 'react-icons/md';
import { BiCrown } from 'react-icons/bi';
import Script from 'next/script';

export default function SubscriptionStep({ 
    form, 
    handlePrevStep, 
    handlePayment, 
    selectPlan,
    subscriptionPlans,
    paymentProcessing 
}) {
    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <Script
                id="razorpay-checkout-js"
                src="https://checkout.razorpay.com/v1/checkout.js"
            />
            <h3 className="text-3xl font-extrabold text-gray-900 mb-8 text-left">
                <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block mr-2">Choose</span>
                Your Plan
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {subscriptionPlans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`relative rounded-2xl border-2 p-8 cursor-pointer transition-all duration-200 hover:shadow-xl ${
                            form.selectedPlan === plan.id 
                                ? 'border-[#eea62b] bg-yellow-50 shadow-xl' 
                                : 'border-gray-200 bg-white hover:border-yellow-200'
                        } ${plan.popular ? 'ring-2 ring-yellow-200' : ''}`}
                        onClick={() => selectPlan(plan.id)}
                    >
                        {plan.popular && (
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                <div className="bg-[#eea62b] text-white px-3 py-1 text-xs font-medium rounded-full flex items-center">
                                    <MdStar className="mr-1" />
                                    Most Popular
                                </div>
                            </div>
                        )}

                        <div className="text-center mb-6">
                            {plan.id === 'enterprise' && <BiCrown className="mx-auto text-3xl mb-3 text-[#eea62b]" />}
                            <h4 className="font-semibold text-lg text-gray-900 mb-2">{plan.name}</h4>
                            <div className="text-3xl font-bold text-gray-900 mb-1">₹{plan.price.toLocaleString()}</div>
                            <div className="text-sm text-gray-500">{plan.duration}</div>
                        </div>

                        <ul className="space-y-3 mb-6">
                            {plan.features.map((feature, index) => (
                                <li key={index} className="flex items-start text-sm text-gray-600">
                                    <FiCheck className="mr-3 mt-0.5 flex-shrink-0 text-green-500" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        {form.selectedPlan === plan.id && (
                            <div className="absolute top-4 right-4">
                                <div className="w-6 h-6 bg-[#eea62b] rounded-full flex items-center justify-center">
                                    <FiCheck className="text-white text-sm" />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {form.selectedPlan && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-8">
                    <h4 className="font-medium text-gray-900 mb-2">Plan Summary</h4>
                    {(() => {
                        const selected = subscriptionPlans.find(p => p.id === form.selectedPlan);
                        return (
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">{selected.name} - {selected.duration}</span>
                                <span className="font-semibold text-xl text-gray-900">₹{selected.price.toLocaleString()}</span>
                            </div>
                        );
                    })()}
                </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex-1 bg-gray-100 hover:bg-yellow-100 text-gray-700 font-bold py-3 px-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#eea62b] focus:ring-offset-2"
                >
                    Previous
                </button>
                <button
                    type="button"
                    onClick={handlePayment}
                    disabled={!form.selectedPlan || paymentProcessing}
                    className="flex-1 bg-gradient-to-b from-[#0f4659] to-[#000] text-white font-bold py-3 px-6 rounded-full hover:bg-gray-800 transition text-lg focus:outline-none focus:ring-2 focus:ring-[#eea62b] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    <FiCreditCard className="mr-2" />
                    {paymentProcessing ? 'Processing...' : 'Pay & Register'}
                </button>
            </div>
        </div>
    );
}