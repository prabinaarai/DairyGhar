async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });
  return res.json();
}

export default async function AdminPage() {
  const products = await getProducts();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <a
        href="/admin/add"
        className="bg-green-700 text-white px-4 py-2 rounded-md"
      >
        Add New Product
      </a>

      <table className="w-full mt-6 border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Price</th>
            <th className="p-3 border">Category</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td className="p-3 border">{p.name}</td>
              <td className="p-3 border">Rs. {p.price}</td>
              <td className="p-3 border">{p.category}</td>
              <td className="p-3 border flex gap-3">
                <a
                  href={`/admin/edit/${p._id}`}
                  className="text-blue-600 font-semibold"
                >
                  Edit
                </a>

                <form action={`/api/products/${p._id}`} method="POST">
                  <input type="hidden" name="_method" value="DELETE" />
                  <button className="text-red-600 font-semibold">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
