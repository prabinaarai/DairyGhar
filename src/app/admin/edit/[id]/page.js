"use client";

import { useState, useEffect } from "react";

export default function EditProductPage({ params }) {
  const id = params.id;

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(product),
    });

    if (res.ok) {
      alert("Product updated!");
      window.location.href = "/admin";
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Product</h1>

      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          className="border p-3 w-full"
          value={product.name}
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />

        <input
          className="border p-3 w-full"
          value={product.price}
          onChange={(e) => setProduct({ ...product, price: e.target.value })}
        />

        <input
          className="border p-3 w-full"
          value={product.category}
          onChange={(e) =>
            setProduct({ ...product, category: e.target.value })
          }
        />

        <input
          className="border p-3 w-full"
          value={product.image}
          onChange={(e) => setProduct({ ...product, image: e.target.value })}
        />

        <textarea
          className="border p-3 w-full"
          value={product.description}
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
        ></textarea>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
          Update Product
        </button>
      </form>
    </div>
  );
}
