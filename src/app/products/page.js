import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { dummyProducts } from "@/lib/dummyData";

async function getProducts() {
  const isConnected = await connectDB();
  if (!isConnected) return dummyProducts;

  try {
    const products = await Product.find().sort({ createdAt: -1 });
    if (products.length === 0) return dummyProducts;
    return JSON.parse(JSON.stringify(products));
  } catch (error) {
    console.error("Error fetching products:", error);
    return dummyProducts;
  }
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">All Products</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our complete range of fresh and organic dairy products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.length === 0 ? (
              <div className="col-span-full text-center text-gray-500">
                No products available at the moment.
              </div>
            ) : (
              products.map((product) => (
                <article key={product._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col">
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
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-gray-900">{product.name}</h4>
                      <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        {product.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 flex-1">
                      {product.description || "Fresh and organic dairy product."}
                    </p>
                    
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <div className="text-2xl font-bold text-green-700">
                        Rs. {product.price}
                      </div>
                      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
