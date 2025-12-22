"use client";

import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { addToast } = useToast();

    return (
        <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col h-full">
            <div className="relative h-64 w-full bg-gray-200">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        No Image
                    </div>
                )}
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-gray-900">{product.name}</h4>
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        {product.category}
                    </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {product.description || "Fresh and organic dairy product."}
                </p>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="text-2xl font-bold text-green-700">
                        Rs. {product.price}
                    </div>
                    <button
                        onClick={() => {
                            addToCart(product);
                            addToast("Added to cart!", "success");
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </article>
    );
}
