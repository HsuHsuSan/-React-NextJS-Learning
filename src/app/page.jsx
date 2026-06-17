// src/app/page.jsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-12 rounded-2xl shadow-xl max-w-2xl w-full text-center">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Product Management System
          </h1>
      
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            View All Products
          </Link>
          
          <Link
            href="/products/create"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            Add New Product
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-10 text-sm text-gray-400">
          <p>© 2026 Product Management System</p>
        </div>
      </div>
    </div>
  );
}