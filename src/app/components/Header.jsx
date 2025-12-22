"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

import { useRouter } from "next/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { cartCount } = useCart();
  const [mount, setMount] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMount(true);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.slice(0, 5)); // Limit to 5 suggestions
        }
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300); // Debounce
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      if (searchQuery.trim()) {
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
        setShowSuggestions(false);
        setOpen(false); // Close mobile menu if open
      }
    }
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.jpeg" alt="Dairy Ghar Logo" className="h-10 w-auto" />
          <div>
            <h2 className="text-xl font-bold text-gray-900 leading-none">Dairy Ghar</h2>
            <div className="text-xs text-gray-500 font-medium">
              Quality milk & dairy products
            </div>
          </div>
        </Link>

        <nav
          className={`${open ? "flex" : "hidden"
            } md:flex absolute md:static top-20 right-6 bg-white md:bg-transparent p-6 md:p-0 rounded-xl shadow-xl md:shadow-none flex-col md:flex-row gap-6 md:items-center border md:border-none border-gray-100`}
        >
          <Link href="/#products" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Products</Link>
          <Link href="/#about" className="text-gray-600 hover:text-green-600 font-medium transition-colors">About</Link>
          <Link href="/#services" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Services</Link>
          <Link href="/contactUs" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Contact</Link>

          <div className="relative hidden md:block group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-15">🔍</span>
            <input
              type="search"
              className="pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-green-500 w-64 transition-all relative z-10"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay to allow click
              onKeyDown={handleSearch}
            />

            {/* Autocomplete Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20">
                {suggestions.map((product) => (
                  <div
                    key={product._id}
                    onClick={() => {
                      router.push(`/search?q=${encodeURIComponent(product.name)}`);
                      setSearchQuery(product.name);
                      setShowSuggestions(false);
                    }}
                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3 transition-colors border-b last:border-0 border-gray-50"
                  >
                    {product.image ? (
                      <img src={product.image} alt="" className="w-8 h-8 rounded-full object-cover bg-gray-100" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-xs">🥛</div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-800 line-clamp-1">{product.name}</p>
                      <p className="text-xs text-green-600 font-semibold">Rs. {product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 text-gray-600 hover:text-green-600 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {mount && cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          <Link href="/cart" className="hidden md:inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-full font-semibold transition-colors shadow-sm hover:shadow-md">
            Order Now
          </Link>

          <button
            className="md:hidden text-2xl text-gray-700"
            aria-label="Open menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
