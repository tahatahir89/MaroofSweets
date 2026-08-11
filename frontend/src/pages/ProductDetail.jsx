import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Minus, Plus, Heart, Truck, ShieldCheck } from "lucide-react";
import api from "../api/axios.js";
import { products as mockProducts } from "../data/mockData.js";
import StarRating from "../components/StarRating.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { PLACEHOLDER_IMAGE } from "../utils/placeholder.js";

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [variant, setVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${slug}`);
        setProduct(data);
        setVariant(data.variants?.[0] || null);
      } catch {
        const found = mockProducts.find((p) => p.slug === slug);
        setProduct(found || null);
        setVariant(found?.variants?.[0] || null);
      } finally {
        setLoading(false);
        setActiveImage(0);
        setQuantity(1);
      }
    })();
  }, [slug]);

  if (loading) return <div className="max-w-7xl mx-auto px-5 py-24 text-center text-maroof-ink/50">Loading...</div>;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-24 text-center">
        <h2 className="font-display text-2xl font-semibold">Product not found</h2>
        <Link to="/products" className="text-maroof-red hover-underline mt-3 inline-block">Back to Products</Link>
      </div>
    );
  }

  const price = variant?.price ?? product.basePrice;

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 gap-12">
      <div>
        <div className="rounded-xl2 overflow-hidden bg-maroof-softpink aspect-square">
          <img src={product.images?.[activeImage] || PLACEHOLDER_IMAGE} alt={product.name} className="w-full h-full object-cover" />
        </div>
        {product.images?.length > 1 && (
          <div className="flex gap-3 mt-4">
            {product.images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${activeImage === i ? "border-maroof-red" : "border-transparent"}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold">{product.name}</h1>
        <div className="flex items-center gap-2 mt-3">
          <StarRating rating={product.rating} />
          <span className="text-sm text-maroof-ink/50">({product.numReviews} reviews)</span>
        </div>
        <div className="mt-5 text-2xl font-semibold text-maroof-red">Rs. {price?.toLocaleString()}</div>
        <p className="mt-4 text-maroof-ink/70 leading-relaxed">{product.description || product.shortDescription}</p>

        {product.variants?.length > 0 && (
          <div className="mt-6">
            <span className="text-sm font-medium">Size / Weight</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {product.variants.map((v) => (
                <button
                  key={v.label}
                  onClick={() => setVariant(v)}
                  className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                    variant?.label === v.label ? "bg-maroof-red text-white border-maroof-red" : "border-maroof-pink hover:bg-maroof-softpink"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-4">
          <span className="text-sm font-medium">Quantity</span>
          <div className="flex items-center border border-maroof-pink rounded-full overflow-hidden">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-2.5 hover:bg-maroof-softpink"><Minus size={14} /></button>
            <span className="px-4 text-sm font-medium">{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)} className="p-2.5 hover:bg-maroof-softpink"><Plus size={14} /></button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-7">
          <button
            onClick={() => addItem(product, variant?.label, price, quantity)}
            className="flex-1 min-w-[160px] bg-maroof-red text-white py-3.5 rounded-full font-semibold hover:bg-maroof-darkred transition-colors"
          >
            Add to Cart
          </button>
          <Link
            to="/checkout"
            onClick={() => addItem(product, variant?.label, price, quantity)}
            className="flex-1 min-w-[160px] text-center border border-maroof-red text-maroof-red py-3.5 rounded-full font-semibold hover:bg-maroof-softpink transition-colors"
          >
            Buy Now
          </Link>
          <button aria-label={isWishlisted(product._id) ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggle(product)} className={`p-3.5 rounded-full border transition-colors ${isWishlisted(product._id) ? "bg-maroof-red border-maroof-red text-white" : "border-maroof-pink hover:bg-maroof-softpink"}`}>
            <Heart size={18} className={isWishlisted(product._id) ? "fill-white" : ""} />
          </button>
        </div>

        <div className="mt-4">
          <WhatsAppButton
            floating={false}
            label="Ask about this on WhatsApp"
            message={`Hello Maroof Sweets, I'd like to ask about ${product.name}${variant ? ` (${variant.label})` : ""}.`}
          />
        </div>

        <div className="mt-8 space-y-3 border-t border-maroof-pink/60 pt-6 text-sm text-maroof-ink/70">
          <div className="flex items-center gap-2"><Truck size={16} className="text-maroof-red" /> Delivery charges calculated at checkout by your area</div>
          <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-maroof-red" /> Freshly prepared, quality checked before dispatch</div>
        </div>

        {product.ingredients?.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold text-sm mb-2">Ingredients</h3>
            <p className="text-sm text-maroof-ink/60">{product.ingredients.join(", ")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
