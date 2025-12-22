import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { dummyProducts } from "@/lib/dummyData";
import ProductCard from "./ProductCard";

async function getProducts() {
  const isConnected = await connectDB();
  if (!isConnected) return dummyProducts;

  try {
    const products = await Product.find().limit(6).sort({ createdAt: -1 });
    if (products.length === 0) return dummyProducts;
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("Error fetching products:", error);
    return dummyProducts;
  }
}

export default async function Products() {
  const products = await getProducts();

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Fresh Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Straight from our farm to your doorstep. Experience the taste of purity with our range of dairy products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              No products available at the moment.
            </div>
          ) : (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>

        <div className="text-center mt-12">
          <a href="/products" className="inline-block border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
