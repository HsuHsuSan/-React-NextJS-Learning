// src/components/Navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = document.cookie
      .split('; ')
      .find(row => row.startsWith('token='));
    
    const role = document.cookie
      .split('; ')
      .find(row => row.startsWith('role='))
      ?.split('=')[1];

    setIsLoggedIn(!!token);
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    document.cookie = 'role=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    router.push('/');
  };

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold">
            🛒 Product Management
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-gray-300">Home</Link>
            
            {isLoggedIn ? (
              <>
                <Link href="/products" className="hover:text-gray-300">Products</Link>
                <Link href="/products/create" className="hover:text-gray-300">Add Product</Link>
                
                {/* 👑 Admin Only */}
                {userRole === 'admin' && (
                  <>
                    <Link href="/dashboard" className="hover:text-gray-300">Dashboard</Link>
                    <Link href="/users" className="hover:text-gray-300">Users</Link>
                  </>
                )}
                
                <span className="text-gray-400">|</span>
                
                {/* 👤 Role Badge */}
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  userRole === 'admin' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-blue-500 text-white'
                }`}>
                  {userRole === 'admin' ? '👑 Admin' : '👤 User'}
                </span>
                
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/Login" className="hover:text-gray-300">Login</Link>
                <Link href="/register" className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}