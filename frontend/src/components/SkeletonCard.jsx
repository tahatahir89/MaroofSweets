import React from "react";

export default function SkeletonCard() {
  return (
    <div className="rounded-xl2 bg-white shadow-card overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-maroof-softpink" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-maroof-softpink rounded w-3/4" />
        <div className="h-3 bg-maroof-softpink rounded w-full" />
        <div className="h-3 bg-maroof-softpink rounded w-1/2" />
      </div>
    </div>
  );
}
