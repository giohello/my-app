"use client";

import { useEffect, useState, use } from "react";

export default function ProductDetails({ params }) {
  const { id } = use(params);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);

        if (!res.ok) {
          throw new Error("oh mein Gott, problem!");
        }

        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError("oh nooooo, problem");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>{product.title}</h2>
      <Image src={product.image} width="200" alt={product.title} />
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      <a href="/products">back</a>
    </div>
  );
}
