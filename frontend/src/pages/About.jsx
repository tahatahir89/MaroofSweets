import React from "react";

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-16">
      <h1 className="font-display text-4xl font-semibold text-center mb-3">The Sweet Story Behind Maroof Sweets</h1>
      <p className="text-center text-maroof-ink/60 max-w-2xl mx-auto mb-12">
        Fresh ingredients, traditional recipes, and modern presentation — baked with hygiene and quality at the
        center of everything, for every celebration.
      </p>
      <img
        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop"
        alt="Maroof Sweets bakery"
        className="w-full h-[360px] object-cover rounded-xl2 shadow-card mb-12"
      />
      <div className="grid sm:grid-cols-3 gap-8 text-center mb-16">
        <div><div className="font-display text-3xl text-maroof-red font-semibold">10+</div><div className="text-sm text-maroof-ink/60 mt-1">Years of Excellence</div></div>
        <div><div className="font-display text-3xl text-maroof-red font-semibold">50+</div><div className="text-sm text-maroof-ink/60 mt-1">Delicious Products</div></div>
        <div><div className="font-display text-3xl text-maroof-red font-semibold">10,000+</div><div className="text-sm text-maroof-ink/60 mt-1">Happy Customers</div></div>
      </div>
      <div className="prose max-w-none text-maroof-ink/70 leading-relaxed">
        <p>
          Maroof Sweets began with a simple idea: bring the warmth of a traditional Pakistani bakery into a modern,
          premium experience. Every cake, pastry, and box of mithai is made fresh, using quality ingredients and
          recipes passed down through generations — then presented the way a celebration deserves.
        </p>
      </div>
    </div>
  );
}
