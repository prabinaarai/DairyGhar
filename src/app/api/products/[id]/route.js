import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

// GET single product
export async function GET(req, { params }) {
  await connectDB();
  const product = await Product.findById(params.id);
  return Response.json(product);
}

// UPDATE product
export async function PUT(req, { params }) {
  await connectDB();
  const data = await req.json();
  const updated = await Product.findByIdAndUpdate(params.id, data, { new: true });
  return Response.json(updated);
}

// DELETE product
export async function DELETE(req, { params }) {
  await connectDB();
  await Product.findByIdAndDelete(params.id);
  return Response.json({ message: "Product deleted" });
}
