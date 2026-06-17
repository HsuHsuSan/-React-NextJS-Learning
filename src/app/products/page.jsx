// src/app/products/page.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userRole, setUserRole] = useState('user');

  useEffect(() => {
    // ✅ Role ကိုသေချာယူတယ်
    const getRole = () => {
      const role = document.cookie
        .split('; ')
        .find(row => row.startsWith('role='))
        ?.split('=')[1] || 'user';
      
      console.log('🔑 User role from cookie:', role);
      setUserRole(role);
    };

    getRole();
    fetchProducts();

    // ✅ Cookie ပြောင်းရင် Role ကို update လုပ်တယ်
    const interval = setInterval(getRole, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setProducts(data || []);
    } catch (error) {
      console.error('❌ Error fetching products:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (userRole !== 'admin') {
      alert('Only admin can delete products');
      return;
    }

    if (!confirm(`Are you sure you want to delete product ${id}?`)) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      await fetchProducts();
    } catch (error) {
      console.error('❌ Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">Loading products...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-red-100 text-red-700 p-3 rounded">
            Error: {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Products</h1>
              <p className="text-gray-500 mt-1">
                {products.length} products found
              </p>
              {/* ✅ Role ကိုပြမယ် */}
              <p className="text-sm mt-1">
                Role: <span className={`font-bold ${userRole === 'admin' ? 'text-red-600' : 'text-blue-600'}`}>
                  {userRole === 'admin' ? '👑 Admin' : '👤 User'}
                </span>
              </p>
            </div>
            <Link
              href="/products/create"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              + Add Product
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No.</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.name}</td>
                  <td className="px-6 py-4 text-sm font-bold text-green-600">
                    ${parseFloat(product.price).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{product.description || '-'}</td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      View
                    </Link>

                    {/* ✅ Admin ပဲ Edit မြင်ရမယ် */}
                    {userRole === 'admin' && (
                      <Link
                        href={`/products/edit/${product.id}`}
                        className="text-yellow-600 hover:text-yellow-900 mr-3"
                      >
                        Edit
                      </Link>
                    )}

                    {/* ✅ Admin ပဲ Delete မြင်ရမယ် */}
                    {userRole === 'admin' && (
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}