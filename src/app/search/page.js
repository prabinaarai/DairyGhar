import Link from "next/link";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

async function getSearchResults(query) {
    await connectDB();
    if (!query) return [];

    const regex = new RegExp(query, "i");
    try {
        const products = await Product.find({
            $or: [{ name: regex }, { description: regex }, { category: regex }],
        });
        return JSON.parse(JSON.stringify(products));
    } catch (error) {
        console.error("Search error:", error);
        return [];
    }
}

export default async function SearchPage({ searchParams }) {
    const { q } = await searchParams; // searchParams is a promise in Next.js 15+ 
    // Actually in Next 15 it might be awaitable, 
    // but assuming standard 14/15 behavior where it's an object or we await it.
    // Next.js versions vary, but safe to treat as object for now or await if it's 15.
    // The user's package.json says next: 16.0.7.
    // In Next 15+, searchParams is a Promise.

    const products = await getSearchResults(q);

    return (
        <>
            <Header />
            <main className="min-h-screen bg-gray-50 pt-32 pb-20">
                <div className="container mx-auto px-6">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">
                            Search Results for "{q}"
                        </h1>
                        <p className="text-gray-600">
                            Found {products.length} result{products.length !== 1 ? "s" : ""}
                        </p>
                    </div>

                    {products.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="text-6xl mb-4">🔍</div>
                            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                                No products found
                            </h2>
                            <p className="text-gray-500 mb-8">
                                Try searching for milk, curd, or ghee.
                            </p>
                            <Link
                                href="/#products"
                                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
                            >
                                View All Products
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
