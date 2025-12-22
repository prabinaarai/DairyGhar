"use client";

import { useCart } from "@/context/CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <>
            <Header />
            <main className="min-h-screen bg-gray-50 pt-32 pb-20">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Cart</h1>

                    {cart.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl text-gray-700 font-semibold mb-4">Your cart is empty</h2>
                            <p className="text-gray-500 mb-8">Looks like you haven't added any fresh dairy products yet.</p>
                            <Link
                                href="/#products"
                                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
                            >
                                Browse Products
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col lg:flex-row gap-12">
                            <div className="lg:w-2/3 space-y-6">
                                {cart.map((item) => (
                                    <div
                                        key={item._id}
                                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6"
                                    >
                                        <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                                            {item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex items-center justify-center h-full text-gray-400 text-xs">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                            <p className="text-green-600 font-medium">Rs. {item.price}</p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div className="text-lg font-bold text-gray-900 w-24 text-center">
                                            Rs. {item.price * item.quantity}
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="text-red-500 hover:text-red-700 p-2"
                                            title="Remove item"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}

                                <button
                                    onClick={clearCart}
                                    className="text-red-600 hover:text-red-800 text-sm font-semibold underline"
                                >
                                    Clear Cart
                                </button>
                            </div>

                            <div className="lg:w-1/3">
                                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 sticky top-32">
                                    <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between text-gray-600">
                                            <span>Subtotal</span>
                                            <span>Rs. {cartTotal}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Delivery</span>
                                            <span className="text-green-600">150</span>
                                        </div>
                                        <div className="border-t border-gray-100 pt-4 flex justify-between text-xl font-bold text-gray-900">
                                            <span>Total</span>
                                            <span>Rs. {cartTotal + 150}</span>
                                        </div>
                                    </div>

                                    <Link
                                        href="/checkout"
                                        className="w-full block text-center bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-transform hover:scale-[1.02] shadow-lg shadow-green-200"
                                    >
                                        Proceed to Checkout
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
