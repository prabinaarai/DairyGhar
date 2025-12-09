import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    image: String,
    price: Number,
    category: String,
    description: String
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
