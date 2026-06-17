"use client";

import {
  useEffect,
  useState,
} from "react";

export default function ProductTable() {
  const [products, setProducts] =
    useState([]);

  async function getProducts() {
    const res = await fetch(
      "/api/products"
    );

    const data =
      await res.json();

    setProducts(data);
  }

  async function remove(id) {
    await fetch(
      `/api/products/${id}`,
      {
        method: "DELETE",
      }
    );

    getProducts();
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Products
        </h2>

        <a
          href="/products/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </a>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-3">
              ID
            </th>
            <th className="text-left p-3">
              Name
            </th>
            <th className="text-left p-3">
              Price
            </th>
            <th className="text-left p-3">
              Description
            </th>
            <th className="text-left p-3">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              className="border-b"
            >
              <td className="p-3">
                {p.id}
              </td>

              <td className="p-3">
                {p.name}
              </td>

              <td className="p-3">
                ${p.price}
              </td>

              <td className="p-3">
                {p.description}
              </td>

              <td className="p-3">
                <button
                  onClick={() =>
                    remove(p.id)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}