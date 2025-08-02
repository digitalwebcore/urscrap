'use client'

import { FiCheck } from 'react-icons/fi';

export default function SuccessStep() {
    return (
        <div className="bg-white rounded-lg shadow-lg border border-purple-200 p-8 text-center">
            <div className="text-6xl mb-6">🎉</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Registration Successful!</h3>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <p className="font-medium text-lg text-gray-900 mb-4">What happens next?</p>
                <div className="text-left space-y-4">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                            <FiCheck className="text-white text-sm" />
                        </div>
                        <span className="text-gray-600">Payment confirmed & subscription activated</span>
                    </div>
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-4">
                            <span className="text-white text-sm font-medium">2</span>
                        </div>
                        <span className="text-gray-600">Admin will review your application</span>
                    </div>
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                            <span className="text-white text-sm font-medium">3</span>
                        </div>
                        <span className="text-gray-600">You'll receive email confirmation once approved</span>
                    </div>
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-[#eea62b] rounded-full flex items-center justify-center mr-4">
                            <span className="text-white text-sm font-medium">4</span>
                        </div>
                        <span className="text-gray-600">Access your seller dashboard & start listing!</span>
                    </div>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                <p className="text-blue-800 font-medium">
                    📧 Check your email for payment receipt and further instructions
                </p>
            </div>

            <button
                type="button"
                onClick={() => window.location.href = '/auth/seller/signin'}
                className="bg-[#eea62b] hover:bg-[#eea62b] text-white font-medium py-3 px-8 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
                Go to Sign In
            </button>
        </div>
    );
}