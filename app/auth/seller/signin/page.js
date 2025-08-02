'use client'
import React, { useState } from 'react'
import { getSession, signIn } from 'next-auth/react'
import { IoMailOutline } from 'react-icons/io5'
import { RiLockPasswordLine } from 'react-icons/ri'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { useRouter } from 'next/navigation'

export default function SignInPage() {
    const userType = 'seller'
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')
        try {
            const result = await signIn('credentials', {
                redirect: false,
                email,
                password,
                userType
            })
            if (result?.error) {
                setError(result.error)
                setIsLoading(false)
                return
            }
            if (!result?.ok) {
                setError('Sign in failed. Please check your credentials.')
                setIsLoading(false)
                return
            }
            const session = await getSession()
            if (session?.user) {
                const role = session.user.role || []
                if (role === "seller") {
                    router.push('/seller/post')
                } else {
                    router.push('/')
                }
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.')
            setIsLoading(false)
        }
    }

    const handleGoogleSignIn = async () => {
        try {
            const result = await signIn('google', {
                // callbackUrl: 'http://localhost:3000/',
                callbackUrl: process.env.NEXT_PUBLIC_SITE_URL,
                redirect: false,
            });

            if (result?.error) {
                // // console.log(result?.error)
                setError(result.error);
            } else if (result?.url) {
                router.push(result.url);
            }
        } catch (error) {
            setError('An error occurred during Google sign-in');
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-12">
            <div className="max-w-xl w-full flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 mb-4">
                    Seller <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block">Login</span>
                </h1>
                <p className="text-gray-600 mb-8 text-base font-medium max-w-2xl mx-auto">
                    Access your seller account to post and manage your scrap listings. Welcome back to <span className="font-bold text-[#eea62b]">urscrap</span>!
                </p>
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 w-full" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5 items-center">
                    <div className="w-full">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2 text-left">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <IoMailOutline className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="pl-10 block w-full rounded-lg border-2 border-gray-200 py-3 px-4 text-gray-900 bg-white placeholder-gray-400 font-medium focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>
                    <div className="w-full">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2 text-left">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <RiLockPasswordLine className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-10 pr-10 block w-full rounded-lg border-2 border-gray-200 py-3 px-4 text-gray-900 bg-white placeholder-gray-400 font-medium focus:ring-2 focus:ring-[#eea62b] focus:border-[#eea62b] focus:outline-none transition-colors duration-200"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-[#eea62b] transition-colors duration-200"
                            >
                                {showPassword ? <FiEyeOff className="h-5 w-5 text-gray-400" /> : <FiEye className="h-5 w-5 text-gray-400" />}
                            </button>
                        </div>
                    </div>
                    <div className="w-full flex justify-end">
                        <a href="#" className="text-sm font-medium text-[#eea62b] hover:text-black hover:underline transition-colors duration-200">Forgot your password?</a>
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="mt-4 w-full px-6 py-3 bg-gradient-to-b from-[#0f4659] to-[#000] text-white rounded-full hover:bg-gray-800 transition font-bold text-lg disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <div className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Signing In...
                            </div>
                        ) : (
                            'Sign In'
                        )}
                    </button>
                </form>
            </div>
        </div>
    )
}