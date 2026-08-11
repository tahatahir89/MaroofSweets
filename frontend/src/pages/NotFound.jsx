import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-5 py-32 text-center">
      <div className="text-6xl mb-4">🥐</div>
      <h1 className="font-display text-2xl font-semibold">Page not found</h1>
      <Link to="/" className="inline-block mt-6 bg-maroof-red text-white px-6 py-3 rounded-full font-semibold">Back to Home</Link>
    </div>
  );
}
