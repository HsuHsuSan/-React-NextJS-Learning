"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // read cookie function
  const checkAuth = () => {
    if (typeof document === "undefined") return;

    const cookies = document.cookie.split("; ").reduce((acc, cookie) => {
      const [key, value] = cookie.split("=");
      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {});

    const token = cookies.token || null;
    const role = cookies.role || null;

    console.log("🔍 Navbar - Token:", token ? "Exists" : "Not found");
    console.log("🔍 Navbar - Role:", role);
    console.log("🔍 Navbar - All cookies:", document.cookie);

    setIsLoggedIn(!!token);
    setUserRole(role);
  };

  useEffect(() => {
    checkAuth();

    // update function when cookie is change
    const interval = setInterval(checkAuth, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    setShowLogoutModal(false);
    setIsLoggedIn(false);
    setUserRole(null);
    window.location.href = "/";
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  return (
    <>
      <nav className="bg-gray-800 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-xl font-bold hover:text-gray-300">
              🛒 Product Management
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/" className="hover:text-gray-300 transition">
                Home
              </Link>

              {isLoggedIn ? (
                <>
                  <Link
                    href="/products"
                    className="hover:text-gray-300 transition"
                  >
                    Products
                  </Link>
                  <Link
                    href="/products/create"
                    className="hover:text-gray-300 transition"
                  >
                    Add Product
                  </Link>

                  {userRole === "admin" && (
                    <>
                      <Link
                        href="/dashboard"
                        className="hover:text-gray-300 transition"
                      >
                        Dashboard
                      </Link>
                      <Link
                        href="/users"
                        className="hover:text-gray-300 transition"
                      >
                        Users
                      </Link>
                    </>
                  )}

                  <span className="text-gray-400">|</span>

                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      userRole === "admin"
                        ? "bg-blue-500 text-white"
                        : "bg-blue-500 text-white"
                    }`}
                  >
                    {userRole === "admin" ? "👑 Admin" : "👤 User"}
                  </span>

                  <button
                    onClick={handleLogoutClick}
                    className="bg-black hover:bg-blue-600 px-3 py-1 rounded text-sm transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/Login"
                    className="hover:text-gray-300 transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4">
            <div className="text-center">
              
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Are you sure?
              </h2>
              <p className="text-gray-600 mb-6">
                You are about to logout from your account.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={cancelLogout}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2.5 rounded-lg transition font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="flex-1 bg-black hover:bg-blue-600 text-white py-2.5 rounded-lg transition font-medium"
                >
                  Yes, Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
