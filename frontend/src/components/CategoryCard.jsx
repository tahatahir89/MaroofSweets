import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PLACEHOLDER_IMAGE } from "../utils/placeholder.js";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group relative rounded-xl2 overflow-hidden aspect-[3/4] block shadow-card hover:shadow-soft transition-shadow"
    >
      <img
        src={category.image || PLACEHOLDER_IMAGE}
        alt={category.name}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-maroof-darkred/85 via-maroof-darkred/10 to-transparent transition-opacity group-hover:from-maroof-red/90" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="font-display text-xl font-semibold">{category.name}</h3>
        <p className="text-xs text-white/80 mt-1 line-clamp-1">{category.description}</p>
        <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
          Shop now <ArrowUpRight size={14} />
        </div>
      </div>
    </Link>
  );
}
