import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { dummyProducts } from "@/lib/dummyData";

export async function GET(req) {
  const isConnected = await connectDB();
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q");

  if (!isConnected) {
    let products = dummyProducts;
    if (query) {
      const lowerQuery = query.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerQuery) ||
          p.category.toLowerCase().includes(lowerQuery)
      );
    }
    return Response.json(products);
  }
  try {
    let filter = {};
    if (query) {
      const regex = new RegExp(query, "i");
      filter = {
        $or: [{ name: regex }, { description: regex }, { category: regex }],
      };
    }
    const products = await Product.find(filter);
    return Response.json(products);
  } catch (error) {
    return Response.json(dummyProducts);
  }
}

export async function POST(req) {
  const isConnected = await connectDB();
  if (!isConnected) {
    return Response.json({ error: "Database connection failed" }, { status: 503 });
  }
  const data = await req.json();
  const product = await Product.create(data);
  return Response.json(product);
}
