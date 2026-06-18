"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cookies = document.cookie.split("; ").reduce((acc, cookie) => {
      const [key, value] = cookie.split("=");
      acc[key] = value;
      return acc;
    }, {});

    const token = cookies.token;
    const role = cookies.role || null;

    setIsLoggedIn(!!token);
    setUserRole(role);

    if (token) {
      fetchProducts();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold text-gray-800">
                  🛒 Product Management System
                </h1>
                <p className="text-gray-500 mt-2">
                  Welcome back! {userRole === "admin" ? "👑 Admin" : "👤 User"}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="bg-black hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition"
                >
                  View Products
                </Link>
                <Link
                  href="/products/create"
                  className="bg-black hover:bg-green-700 text-white px-6 py-2.5 rounded-lg transition"
                >
                  Add Product
                </Link>
                {userRole === "admin" && (
                  <Link
                    href="/dashboard"
                    className="bg-black hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg transition"
                  >
                    👑 Dashboard
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                📦 Products ({products.length})
              </h2>
              <Link
                href="/products"
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                View All →
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-8 text-blue-500">
                Loading products...
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No products available. Create your first product!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.slice(0, 4).map((product) => (
                  <div
                    key={product.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                  >
                    <h3 className="font-semibold text-gray-800 truncate">
                      {product.name}
                    </h3>
                    <p className="text-xl font-bold text-green-600">
                      ${parseFloat(product.price).toFixed(2)}
                    </p>
                    {product.description && (
                      <p className="text-gray-500 text-sm line-clamp-2">
                        {product.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-12 rounded-2xl shadow-xl max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          🛒 Product Management System
        </h1>

        <div className="border-t border-gray-200 my-8"></div>

        <div className="mt-10 text-sm text-gray-400">
          <p>© 2026 Product Management System</p>
        </div>
      </div>
    </div>
  );
}
