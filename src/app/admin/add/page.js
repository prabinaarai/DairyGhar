"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useToast } from "@/context/ToastContext";

export default function AddProductPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        addToast("Product added successfully!", "success");
        router.push("/admin");
        router.refresh(); // Refresh to show new product
      } else {
        addToast("Failed to add product", "error");
      }
    } catch (error) {
      console.error(error);
      addToast("An error occurred", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Add New Product
          </h1>
          <Link href="/admin" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">
            &larr; Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">

          {/* Form Section */}
          <div className="md:w-3/5 p-8 lg:p-12">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Product Details</h2>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Product Name</label>
                <input
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
                  placeholder="e.g. Fresh Cow Milk"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Price (Rs.)</label>
                  <input
                    name="price"
                    type="number"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
                    placeholder="0.00"
                    value={form.price}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Category</label>
                  <select
                    name="category"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all bg-white"
                    onChange={handleChange}
                    value={form.category}
                  >
                    <option value="" disabled>Select...</option>
                    <option value="Milk">Milk</option>
                    <option value="Curd">Curd</option>
                    <option value="Paneer">Paneer</option>
                    <option value="Ghee">Ghee</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Image URL</label>
                <input
                  name="image"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all"
                  placeholder="https://example.com/image.jpg"
                  value={form.image}
                  onChange={handleChange}
                />
                <p className="text-xs text-gray-400 mt-1">Direct link to the product image</p>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Description</label>
                <textarea
                  name="description"
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10 outline-none transition-all resize-none"
                  placeholder="Describe your product..."
                  value={form.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-6 py-3 rounded-xl text-gray-600 font-semibold hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all hover:shadow-lg hover:shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : "Add Product"}
                </button>
              </div>
            </form>
          </div>

          {/* Preview Section */}
          <div className="md:w-2/5 bg-gray-50 border-l border-gray-100 p-8 flex flex-col items-center justify-center text-center">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Preview</h3>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 w-full max-w-xs">
              <div className="bg-gray-200 rounded-xl aspect-square w-full mb-4 overflow-hidden relative">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400?text=No+Image" }}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                    No Image
                  </div>
                )}
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 truncate">{form.name || "Product Name"}</h4>
                <p className="text-xs text-green-600 font-semibold mb-1">{form.category || "Category"}</p>
                <p className="font-bold text-gray-900">Rs. {form.price || "0"}</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-8 max-w-xs">
              This is how your product will appear in the shop.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
