"use client";

import { useRouter } from "next/navigation";
import { useToast } from "@/context/ToastContext";

export default function DeleteButton({ id }) {
  const router = useRouter();
  const { addToast } = useToast();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      addToast("Product deleted", "success");
      router.refresh();
    } else {
      addToast("Failed to delete product", "error");
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="text-red-600 font-semibold hover:text-red-800 transition-colors"
    >
      Delete
    </button>
  );
}
