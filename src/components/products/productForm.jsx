"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductForm() {
  const router = useRouter();

  const [form, setForm] =
    useState({
      name: "",
      price: "",
      description: "",
    });

  async function submit(e) {
    e.preventDefault();

    await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(form),
    });

    router.push("/products");
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">
        Add Product
      </h2>

      <form
        onSubmit={submit}
        className="space-y-4"
      >
        <div>
          <label className="block mb-2 font-medium">
            Product Name
          </label>

          <input
            className="w-full border rounded-lg p-3"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Price
          </label>

          <input
            type="number"
            className="w-full border rounded-lg p-3"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price:
                  e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Description
          </label>

          <textarea
            rows={4}
            className="w-full border rounded-lg p-3"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description:
                  e.target.value,
              })
            }
          />
        </div>

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}