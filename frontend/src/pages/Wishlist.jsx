import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { PLACEHOLDER_IMAGE } from "../utils/placeholder.js";

export default function Wishlist() {
  const { products, loading, toggle } = useWishlist();
  const { addItem } = useCart();

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-14">
      <h1 className="font-display text-3xl font-semibold mb-8">My Wishlist</h1>

      {loading ? (
        <p className="text-maroof-ink/50">Loading your wishlist...</p>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl2 shadow-card">
          <Heart size={40} className="mx-auto text-maroof-pink mb-4" />
          <p className="text-maroof-ink/60">Nothing saved yet — tap the heart on any product to add it here.</p>
          <Link to="/products" className="inline-block mt-5 bg-maroof-red text-white px-6 py-3 rounded-full font-semibold">Explore Products</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => {
            const price = p.variants?.length ? p.variants[0].price : p.basePrice;
            return (
              <div key={p._id} className="bg-white rounded-xl2 shadow-card overflow-hidden">
                <Link to={`/product/${p.slug}`} className="block aspect-[4/3] bg-maroof-softpink overflow-hidden">
                  <img src={p.images?.[0] || PLACEHOLDER_IMAGE} alt={p.name} className="w-full h-full object-cover" />
                </Link>
                <div className="p-4">
                  <Link to={`/product/${p.slug}`} className="font-medium hover:text-maroof-red">{p.name}</Link>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-semibold text-maroof-red">Rs. {price?.toLocaleString()}</span>
                    <div className="flex gap-2">
                      <button onClick={() => addItem(p, p.variants?.[0]?.label, price, 1)} aria-label="Add to cart" className="p-2 rounded-full bg-maroof-red text-white hover:bg-maroof-darkred">
                        <ShoppingBag size={15} />
                      </button>
                      <button onClick={() => toggle(p)} aria-label="Remove from wishlist" className="p-2 rounded-full border border-maroof-pink hover:bg-maroof-softpink">
                        <Heart size={15} className="fill-maroof-red text-maroof-red" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
