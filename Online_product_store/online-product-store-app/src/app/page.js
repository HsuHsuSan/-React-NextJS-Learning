export default function HomePage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-blue-600">
        🛒 Product Store
      </h1>
      <p className="mt-4 text-gray-600">
        Online product store
      </p>

      <div className="mt-6">
        <a
          href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Explore Products
        </a>
      </div>
    </div>
  );
}