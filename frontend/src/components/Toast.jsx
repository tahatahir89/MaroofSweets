import React from "react";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { CheckCircle2 } from "lucide-react";

export default function Toast() {
  const { toast: cartToast } = useCart();
  const { toast: wishlistToast } = useWishlist();
  const toast = cartToast || wishlistToast;
  if (!toast) return null;
  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-maroof-ink text-white px-5 py-3 rounded-full shadow-soft flex items-center gap-2 animate-fadeUp text-sm font-medium">
      <CheckCircle2 size={16} className="text-green-400" /> {toast}
    </div>
  );
}
