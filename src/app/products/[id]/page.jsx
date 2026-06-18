
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userRole, setUserRole] = useState('user');

  useEffect(() => {
    const role = document.cookie
      .split('; ')
      .find(row => row.startsWith('role='))
      ?.split('=')[1] || 'user';
    setUserRole(role);
    
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔍 Fetching product with ID:', id);
      
      const response = await fetch(`/api/products/${id}`);
      
      console.log('📡 Response status:', response.status);
      
      if (!response.ok) {
        if (response.status === 404) {
         
          setError('Product not found');
          setProduct(null);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Product fetched:', data);
      setProduct(data);
      
    } catch (error) {
      console.error('❌ Error fetching product:', error);
      setError(error.message);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="text-blue-500">Loading product...</div>
          </div>
        </div>
      </div>
    );
  }

  //  Product Not Found UI
  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="bg-white rounded-2xl shadow-xl p-12 max-w-lg w-full text-center">
      
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            Product Not Found
          </h1>
          <p className="text-gray-500 mb-4">
            The product you are looking for does not exist or has been removed.
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-6 inline-block">
            <span className="text-sm text-gray-400">
              Product ID: <span className="font-mono text-gray-600 font-semibold">#{id}</span>
            </span>
          </div>
          <div className="border-t border-gray-200 my-6"></div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition shadow-md hover:shadow-lg"
            >
              ← Back to Products
            </Link>
            <Link
              href="/"
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg transition"
            >
               Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Product Detail
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <Link
          href="/products"
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Products
        </Link>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {product.name}
          </h1>

          <div className="text-4xl font-bold text-green-600 mb-6">
            ${typeof product.price === 'string' ? parseFloat(product.price).toFixed(2) : product.price.toFixed(2)}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Description</h2>
            <p className="text-gray-600">
              {product.description || 'No description available.'}
            </p>
          </div>

          <div className="mt-6 flex gap-4">
            <Link
              href="/products"
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg transition"
            >
              Back to Products
            </Link>
            
            {userRole === 'admin' && (
              <Link
                href={`/products/edit/${product.id}`}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg transition"
              >
                Edit Product
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}