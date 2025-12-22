"use client";

import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const { addToast } = useToast();
    const [mounted, setMounted] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const orderData = {
                customer: formData,
                items: cart.map((item) => ({
                    product: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                })),
                total: cartTotal,
                paymentMethod: "QR",
            };

            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData),
            });

            if (res.ok) {
                addToast("Order placed successfully! We will contact you shortly.", "success");
                clearCart();
                router.push("/");
            } else {
                addToast("Failed to place order. Please try again.", "error");
            }
        } catch (error) {
            console.error("Checkout error:", error);
            addToast("An error occurred. Please try again.", "error");
        } finally {
            setLoading(false);
        }
    };

    if (!mounted) return null;

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h1>
                    <button onClick={() => router.push("/")} className="text-green-600 hover:underline">Go Home</button>
                </div>
            </div>
        );
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-gray-50 pt-32 pb-20">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Checkout</h1>

                    <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {/* Left: Form */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Delivery Details</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                        placeholder="98XXXXXXXX"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">Delivery Address</label>
                                    <textarea
                                        name="address"
                                        required
                                        rows="3"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                        placeholder="Your full address..."
                                        value={formData.address}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? "Placing Order..." : `Place Order (Rs. ${cartTotal})`}
                                    </button>
                                    <p className="text-center text-sm text-gray-500 mt-4">
                                        By placing an order, you agree to pay via QR Code scan below or Cash on Delivery.
                                    </p>
                                </div>
                            </form>
                        </div>

                        {/* Right: Summary & QR */}
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <h2 className="text-2xl font-semibold mb-6 text-gray-800">Order Summary</h2>
                                <ul className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {cart.map(item => (
                                        <li key={item._id} className="flex justify-between items-center text-sm">
                                            <span className="text-gray-600">
                                                {item.name} <span className="text-gray-400">x{item.quantity}</span>
                                            </span>
                                            <span className="font-semibold text-gray-800">Rs. {item.price * item.quantity}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="border-t border-gray-100 pt-4 flex justify-between text-xl font-bold text-gray-900">
                                    <span>Total To Pay</span>
                                    <span>Rs. {cartTotal}</span>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                                <h2 className="text-2xl font-semibold mb-4 text-gray-800">Scan to Pay</h2>
                                <p className="text-gray-500 mb-6">Scan the QR code with your payment app</p>

                                <div className="bg-gray-100 w-64 h-64 mx-auto rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                                    {/* Placeholder for QR Code */}
                                    <div className="text-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                                        </svg>
                                        <span className="text-gray-400 font-medium">QR Code Placeholder</span>
                                    </div>
                                </div>

                                <p className="mt-6 text-xs text-gray-400">
                                    * Please verify the amount before confirming payment.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
