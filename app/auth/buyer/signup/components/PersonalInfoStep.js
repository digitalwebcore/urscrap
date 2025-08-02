'use client'

import { IoMailOutline, IoPersonOutline } from 'react-icons/io5';
import { RiLockPasswordLine } from 'react-icons/ri';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export default function PersonalInfoStep({ 
    form, 
    handleChange, 
    handleNextStep, 
    showPassword, 
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword 
}) {
    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-8 text-left">
                <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block mr-2">Personal</span>
                Information
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IoPersonOutline className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="Enter your full name"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IoMailOutline className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            className="pl-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <RiLockPasswordLine className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={form.password}
                            onChange={handleChange}
                            className="pl-10 pr-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="Create a password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-[#eea62b] transition-colors"
                        >
                            {showPassword ? <FiEyeOff className="h-5 w-5 text-gray-400" /> : <FiEye className="h-5 w-5 text-gray-400" />}
                        </button>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <RiLockPasswordLine className="h-5 w-5 text-[#eea62b]" />
                        </div>
                        <input
                            name="confirm"
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            value={form.confirm}
                            onChange={handleChange}
                            className="pl-10 pr-10 block w-full rounded-xl border-2 border-gray-200 py-3 px-4 text-lg font-medium text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                            placeholder="Confirm your password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-[#eea62b] transition-colors"
                        >
                            {showConfirmPassword ? <FiEyeOff className="h-5 w-5 text-gray-400" /> : <FiEye className="h-5 w-5 text-gray-400" />}
                        </button>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={handleNextStep}
                className="w-full bg-gradient-to-b from-[#0f4659] to-[#000] text-white font-bold py-3 px-6 rounded-full hover:bg-gray-800 transition text-lg focus:outline-none focus:ring-2 focus:ring-[#eea62b] focus:ring-offset-2"
            >
                Continue
            </button>
        </div>
    );
}