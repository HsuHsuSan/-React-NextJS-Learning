import Link from "next/link";

const products = [
  { id: 1, name: "iPhone 14", price: "$1200" },
  { id: 2, name: "Samsung S24", price: "$1000" },
  { id: 3, name: "MacBook Air", price: "$1500" },
];

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🛍️ Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-gray-500">{p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}