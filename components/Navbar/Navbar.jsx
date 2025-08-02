'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import { getUserId } from '@/helpers/userHelper'
import Image from 'next/image'

export default function Navbar() {
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false)
  const [isSignupDropdownOpen, setIsSignupDropdownOpen] = useState(false)
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [userId, setUserId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const result = await getUserId()
        if (result && typeof result === 'string') {
          setUserId(result)
        } else {
          setUserId(null)
        }
      } catch (error) {
        console.error('Error checking user session:', error)
        setUserId(null)
      } finally {
        setIsLoading(false)
      }
    }

    checkUserSession()
  }, [])

  const closeDropdowns = () => {
    setIsLoginDropdownOpen(false)
    setIsSignupDropdownOpen(false)
    setIsProfileDropdownOpen(false)
  }

  const handleLogout = async () => {
    try {
      await signOut({ callbackUrl: '/' })
      setUserId(null)
      setIsProfileDropdownOpen(false)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <div className="w-full bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/urscrap-logo.jpg"
              alt="logo"
              width={120}
              height={32}
              className=" h-20 w-32"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2">
            <ul className="flex gap-10 text-lg font-semibold text-gray-700">
              <li>
                <Link href="/" className="hover:text-black transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/home/about" className="hover:text-black transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link href="/home/contact" className="hover:text-black transition-colors duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/home/posts" className="hover:text-black transition-colors duration-200">
                  Posts
                </Link>
              </li>
            </ul>
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {isLoading ? (
              <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
            ) : userId ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setIsProfileDropdownOpen(!isProfileDropdownOpen)
                    setIsLoginDropdownOpen(false)
                    setIsSignupDropdownOpen(false)
                  }}
                  className="w-10 h-10 bg-gradient-to-b from-[#eea62b] to-yellow-400 hover:from-yellow-400 hover:to-[#eea62b] rounded-full flex items-center justify-center transition-all duration-200 shadow-md"
                  aria-label="User profile menu"
                >
                  <svg
                    className="w-6 h-6 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </button>
                {isProfileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={closeDropdowns}></div>
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-5 py-4 text-base text-red-600 hover:bg-red-50 transition-colors duration-200 font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                {/* Login */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setIsLoginDropdownOpen(!isLoginDropdownOpen)
                      setIsSignupDropdownOpen(false)
                      setIsProfileDropdownOpen(false)
                    }}
                    className="text-base border border-gray-300 rounded-full py-2 px-5 bg-gradient-to-b from-white to-gray-50 hover:from-gray-100 hover:to-gray-200 flex items-center gap-2 transition-all duration-200 font-semibold text-gray-800 shadow-sm"
                  >
                    Login
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isLoginDropdownOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isLoginDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={closeDropdowns}></div>
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden">
                        <Link
                          href="/auth/buyer/signin"
                          className="block px-5 py-4 text-base text-gray-800 hover:bg-gray-50 transition-colors duration-200 font-medium"
                          onClick={() => setIsLoginDropdownOpen(false)}
                        >
                          Login as Buyer
                        </Link>
                        <Link
                          href="/auth/seller/signin"
                          className="block px-5 py-4 text-base text-gray-800 hover:bg-gray-50 transition-colors duration-200 font-medium"
                          onClick={() => setIsLoginDropdownOpen(false)}
                        >
                          Login as Seller
                        </Link>
                      </div>
                    </>
                  )}
                </div>
                {/* Sign Up */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setIsSignupDropdownOpen(!isSignupDropdownOpen)
                      setIsLoginDropdownOpen(false)
                      setIsProfileDropdownOpen(false)
                    }}
                    className="text-base border-0 rounded-full py-2 px-6 bg-gradient-to-b from-[#eea62b] to-yellow-400 hover:from-yellow-400 hover:to-[#eea62b] text-black flex items-center gap-2 transition-all duration-200 font-bold shadow-md"
                  >
                    Sign Up
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isSignupDropdownOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isSignupDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={closeDropdowns}></div>
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden">
                        <Link
                          href="/auth/buyer/signup"
                          className="block px-5 py-4 text-base text-gray-800 hover:bg-gray-50 transition-colors duration-200 font-medium"
                          onClick={() => setIsSignupDropdownOpen(false)}
                        >
                          Sign Up as Buyer
                        </Link>
                        <Link
                          href="/auth/seller/signup"
                          className="block px-5 py-4 text-base text-gray-800 hover:bg-gray-50 transition-colors duration-200 font-medium"
                          onClick={() => setIsSignupDropdownOpen(false)}
                        >
                          Sign Up as Seller
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-black hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-6 py-5 space-y-4">
            {/* Links */}
            <div className="space-y-2">
              {['/', '/home/about', '/home/contact', '/home/posts'].map((href, idx) => (
                <Link
                  key={idx}
                  href={href}
                  className="block py-2 text-lg font-semibold text-gray-700 hover:text-black transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {['Home', 'About', 'Contact', 'Posts'][idx]}
                </Link>
              ))}
            </div>

            {/* Auth */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              {isLoading ? (
                <div className="text-center py-4">
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse mx-auto"></div>
                </div>
              ) : userId ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-gradient-to-b from-[#eea62b] to-yellow-400 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <div className="text-sm text-gray-700">Logged in as User</div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-base text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <div className="text-sm font-bold text-gray-500 uppercase tracking-wide">Login</div>
                  <Link
                    href="/auth/buyer/signin"
                    className="block px-4 py-3 text-base text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login as Buyer
                  </Link>
                  <Link
                    href="/auth/seller/signin"
                    className="block px-4 py-3 text-base text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login as Seller
                  </Link>
                  <div className="text-sm font-bold text-gray-500 uppercase tracking-wide mt-4">Sign Up</div>
                  <Link
                    href="/auth/buyer/signup"
                    className="block px-4 py-3 text-base text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up as Buyer
                  </Link>
                  <Link
                    href="/auth/seller/signup"
                    className="block px-4 py-3 text-base text-gray-800 hover:bg-gray-50 rounded-lg transition-colors duration-200 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up as Seller
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
