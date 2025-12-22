import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { dummyProducts } from "@/lib/dummyData";

export async function GET(req, { params }) {
  const isConnected = await connectDB();
  if (!isConnected) {
    const product = dummyProducts.find(p => p._id === params.id);
    return Response.json(product || {});
  }
  try {
    const product = await Product.findById(params.id);
    return Response.json(product);
  } catch (error) {
    const product = dummyProducts.find(p => p._id === params.id);
    return Response.json(product || {});
  }
}

export async function PUT(req, { params }) {
  const isConnected = await connectDB();
  if (!isConnected) {
    return Response.json({ error: "Database connection failed" }, { status: 503 });
  }
  const data = await req.json();
  const updated = await Product.findByIdAndUpdate(params.id, data, { new: true });
  return Response.json(updated);
}

export async function DELETE(req, { params }) {
  const isConnected = await connectDB();
  if (!isConnected) {
    return Response.json({ error: "Database connection failed" }, { status: 503 });
  }
  await Product.findByIdAndDelete(params.id);
  return Response.json({ message: "Product deleted" });
}
