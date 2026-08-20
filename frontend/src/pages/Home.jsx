import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import api from "../api/axios.js";
import { categories as mockCategories } from "../data/mockData.js";
import CategoryCard from "../components/CategoryCard.jsx";
import ProductCard from "../components/ProductCard.jsx";
import SkeletonCard from "../components/SkeletonCard.jsx";

function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

function Stat({ value, suffix, label }) {
  const count = useCountUp(value);
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl font-semibold text-maroof-red">
        {count}
        {suffix}
      </div>
      <div className="text-sm text-maroof-ink/60 mt-1">{label}</div>
    </div>
  );
}

export default function Home() {
  const [categories, setCategories] = useState(mockCategories);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get("/categories"),
          api.get("/products", { params: { featured: true, limit: 9 } }),
        ]);
        if (catRes.data?.length) setCategories(catRes.data);
        setBestSellers(prodRes.data?.products || []);
      } catch {
        // Categories keep their bundled fallback (site structure, not fake
        // products); best sellers just stays empty — see the empty state below.
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroof-softpink via-maroof-cream to-maroof-cream">
        <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center relative">
          <div className="relative z-10 animate-fadeUp">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-maroof-red bg-white/70 px-3 py-1.5 rounded-full mb-5">
              Premium Pakistani Bakery
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] text-maroof-ink">
              Made With Love.
              <br />
              <span className="text-maroof-red">Baked For Happiness.</span>
            </h1>
            <p className="mt-6 text-maroof-ink/70 text-base md:text-lg max-w-md">
              Discover delicious sweets, cakes, pastries and freshly baked treats made with quality ingredients
              and a whole lot of love.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 bg-maroof-red text-white px-7 py-3.5 rounded-full font-semibold shadow-soft hover:bg-maroof-darkred transition-colors">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/products" className="inline-flex items-center gap-2 border border-maroof-red/30 text-maroof-red px-7 py-3.5 rounded-full font-semibold hover:bg-white transition-colors">
                Explore Products
              </Link>
            </div>
          </div>

          <div className="relative h-[380px] md:h-[460px]">
            <img
              src="https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=1200&auto=format&fit=crop"
              alt="Assorted premium cakes and pastries at Maroof Sweets"
              className="w-full h-full object-cover rounded-xl2 shadow-soft"
            />
            <span className="absolute -top-6 -left-6 text-5xl animate-floaty select-none" aria-hidden>🧁</span>
            <span className="absolute top-1/3 -right-6 text-5xl animate-floaty select-none" style={{ animationDelay: "1.2s" }} aria-hidden>🍩</span>
            <span className="absolute -bottom-6 left-1/4 text-5xl animate-floaty select-none" style={{ animationDelay: "2.4s" }} aria-hidden>✨</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Featured Categories</h2>
          <Link to="/products" className="hover-underline text-sm font-medium text-maroof-red hidden sm:inline-flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.slice(0, 8).map((cat) => (
            <CategoryCard key={cat._id || cat.slug} category={cat} />
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-white/60 py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-semibold">Our Best Sellers</h2>
            <Link to="/products" className="hover-underline text-sm font-medium text-maroof-red hidden sm:inline-flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            ) : bestSellers.length > 0 ? (
              bestSellers.slice(0, 9).map((p) => <ProductCard key={p._id} product={p} />)
            ) : (
              <p className="col-span-full text-center text-maroof-ink/50 py-10">
                No featured products yet — check back soon, or browse the full menu.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop"
          alt="Inside the Maroof Sweets bakery kitchen"
          className="rounded-xl2 shadow-card w-full h-[360px] object-cover"
        />
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">The Sweet Story Behind Maroof Sweets</h2>
          <p className="text-maroof-ink/70 leading-relaxed">
            Maroof Sweets brings together fresh ingredients, traditional recipes, and modern presentation —
            baked with hygiene and quality at the center of everything we do, and finished with the kind of
            care that makes every celebration a little sweeter.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-8">
            <Stat value={10} suffix="+" label="Years of Excellence" />
            <Stat value={50} suffix="+" label="Delicious Products" />
            <Stat value={10000} suffix="+" label="Happy Customers" />
          </div>
          <Link to="/about" className="inline-flex items-center gap-1 mt-8 hover-underline text-maroof-red font-medium">
            Read our story <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
