import { useEffect, useState } from "react";
import ProductList from "../components/ProductList";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setProducts([
        { id: 1, name: "iPhone", price: 1000 },
        { id: 2, name: "Laptop", price: 2000 },
        { id: 3, name: "Headphones", price: 200 }
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) return <p className="p-4">Loading...</p>;

  return <ProductList products={products} />;
}

export default Home;