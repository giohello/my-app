"use client";

import { useEffect, useState } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");

        if (!res.ok) {
          throw new Error("oh no, problem");
        }

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError("uh oh, problem");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  return (
    <div>
      <h3>Products List</h3>

      {products.map((product) => (
        <div key={product.id} style={{ marginBottom: "20px" }}>
          <h4>{product.title}</h4>
          <p>${product.price}</p>
          <a href={`/products/${product.id}`}>view details</a>
        </div>
      ))}
    </div>
  );
}