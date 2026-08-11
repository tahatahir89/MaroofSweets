import React from "react";
import { Star } from "lucide-react";

export default function StarRating({ rating = 0, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= Math.round(rating) ? "fill-maroof-red text-maroof-red" : "text-maroof-pink"}
        />
      ))}
    </div>
  );
}
