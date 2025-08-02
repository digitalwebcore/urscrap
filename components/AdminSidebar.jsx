'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, Users, Bell, Search, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';

const AdminSidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    // { 
    //   id: 'dashboard', 
    //   label: 'Dashboard', 
    //   icon: LayoutDashboard, 
    //   href: '/admin/dashboard' 
    // },
    {
      id: 'seller-requests',
      label: 'Seller Requests',
      icon: Users,
      href: '/admin/seller-requests'
    },
    {
      id: 'buyer-requests',
      label: 'Buyer Requests',
      icon: Users,
      href: '/admin/buyer-requests'
    },
    {
      id: 'post-request',
      label: 'Post Requests',
      icon: Users,
      href: '/admin/post-request'
    },
    {
      id: 'sellers-list',
      label: 'Sellers List',
      icon: Users,
      href: '/admin/sellers-list'
    },
    {
      id: 'buyers-list',
      label: 'Buyers List',
      icon: Users,
      href: '/admin/buyers-list'
    },
    {
      id: 'deal-with-us',
      label: 'Deal With Us',
      icon: Users,
      href: '/admin/deal-with-us'
    },
    {
      id: 'material-prices',
      label: 'Material Prices',
      icon: Users,
      href: '/admin/material-prices'
    },
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const isActive = (href) => pathname === href;

  const handleLogout = async () => {
    try {
      await signOut({ callbackUrl: '/' });
      setUserId(null);
      setIsProfileDropdownOpen(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Mobile header */}
      <header className="lg:hidden bg-white shadow-sm border-b border-gray-100 sticky top-0 z-30">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleSidebar}
              className="text-gray-700 hover:text-black"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block mr-2">Admin</span>
              Panel
            </h1>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0 lg:w-64 lg:shadow-none lg:border-r lg:border-purple-100
      `}>
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-100">
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full inline-block mr-2">Admin</span>
              Panel
            </h1>
            <button
              onClick={toggleSidebar}
              className="text-gray-700 lg:hidden"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    w-full flex items-center px-4 py-3 text-left rounded-xl transition-colors duration-200 font-semibold text-lg
                    ${isActive(item.href)
                      ? 'bg-[#eea62b] text-black'
                      : 'text-gray-700 hover:bg-yellow-100 hover:text-black'}
                  `}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-[#eea62b] rounded-full flex items-center justify-center">
                <span className="text-black font-bold">A</span>
              </div>
              <div>
                <p className="font-bold text-gray-900">Admin User</p>
                <p className="text-sm text-gray-500">admin@example.com</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-red-100 rounded-xl transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogOut className="h-4 w-4 mr-3" />
              {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;