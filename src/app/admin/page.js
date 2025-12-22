import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Link from "next/link";
import DeleteButton from "@/app/components/DeleteButton";
import { dummyProducts } from "@/lib/dummyData";
import { logout } from "@/app/actions";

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

export default async function AdminPage() {
  const products = await getProducts();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="flex gap-4">
          <Link
            href="/admin/add"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors shadow-md"
          >
            Add New Product
          </Link>
          <form action={logout}>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors shadow-md">
              Logout
            </button>
          </form>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 border-b font-semibold text-gray-600">Name</th>
              <th className="p-4 border-b font-semibold text-gray-600">Price</th>
              <th className="p-4 border-b font-semibold text-gray-600">Category</th>
              <th className="p-4 border-b font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {products.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-500">
                  No products found. Add one to get started.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-800 font-medium">{p.name}</td>
                  <td className="p-4 text-gray-600">Rs. {p.price}</td>
                  <td className="p-4 text-gray-600">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {p.category}
                    </span>
                  </td>
                  <td className="p-4 flex gap-4">
                    <Link
                      href={`/admin/edit/${p._id}`}
                      className="text-blue-600 font-semibold hover:text-blue-800 transition-colors"
                    >
                      Edit
                    </Link>
                    <DeleteButton id={p._id} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
