import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0f4659] to-[#000] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">
                <span className="bg-[#eea62b] text-black px-2 py-1 rounded-full inline-block">
                  UR
                </span>{" "}
                SCRAP
              </h2>
              <p className="text-gray-300 text-sm">
                Revolutionizing scrap recycling by connecting buyers and sellers through our innovative platform.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-[#eea62b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-300 text-sm">+91 9428989356</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-[#eea62b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-300 text-sm">info@urscrap.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-[#eea62b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-300 text-sm">4, Near Shreeji Complex, Railnagar Main Road, Railnagar-2, Rajkot-360001</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#eea62b]">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/home" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/home/about" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/home/contact" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/home/posts" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                  Browse Posts
                </Link>
              </li>
              <li>
                <Link href="/auth/buyer/signup" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                  Sign Up as Buyer
                </Link>
              </li>
              <li>
                <Link href="/auth/seller/signup" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                  Sign Up as Seller
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          {/* <div>
            <h3 className="text-lg font-semibold mb-6 text-[#eea62b]">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-300 text-sm">Metal Recycling</li>
              <li className="text-gray-300 text-sm">Electronics Recycling</li>
              <li className="text-gray-300 text-sm">Paper & Plastic</li>
              <li className="text-gray-300 text-sm">Pickup Services</li>
              <li className="text-gray-300 text-sm">Container Rental</li>
              <li className="text-gray-300 text-sm">Emergency Pickup</li>
            </ul>
          </div> */}

          {/* Support & Social */}
         
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2024 UR SCRAP. All rights reserved.
            </div>
            {/* <div className="flex space-x-6">
              <Link href="#" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="text-gray-300 hover:text-[#eea62b] transition-colors text-sm">
                Cookie Policy
              </Link>
            </div> */}
          </div>
        </div>

        {/* Newsletter Signup */}
        {/* <div className="mt-8 p-6 bg-gradient-to-r from-[#eea62b] to-yellow-400 rounded-xl">
          <div className="text-center">
            <h3 className="text-xl font-bold text-black mb-2">Stay Updated</h3>
            <p className="text-black text-sm mb-4">
              Get the latest updates on recycling prices and industry news
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border-0 focus:ring-2 focus:ring-[#0f4659] focus:outline-none text-black"
              />
              <button className="px-6 py-2 bg-[#0f4659] text-white rounded-lg hover:bg-black transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </footer>
  )
}

export default Footer 