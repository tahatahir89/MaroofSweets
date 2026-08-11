import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Music2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-maroof-darkred text-maroof-softpink mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-display text-2xl text-white mb-3">Maroof Sweets</h3>
          <p className="text-sm text-maroof-pink/80">Bringing sweetness to every celebration.</p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><Instagram size={16} /></a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><Facebook size={16} /></a>
            <a href="#" aria-label="TikTok" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"><Music2 size={16} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Quick Links</h4>
          <ul className="space-y-2 text-sm text-maroof-pink/80">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/account" className="hover:text-white">My Account</Link></li>
            <li><Link to="/orders" className="hover:text-white">Orders</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Customer Support</h4>
          <ul className="space-y-2 text-sm text-maroof-pink/80">
            <li><a href="#" className="hover:text-white">WhatsApp</a></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
            <li><a href="#" className="hover:text-white">Delivery Information</a></li>
            <li><a href="#" className="hover:text-white">Payment Information</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Payment Methods</h4>
          <ul className="space-y-2 text-sm text-maroof-pink/80">
            <li>JazzCash</li>
            <li>Easypaisa</li>
            <li>Cash on Delivery</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-maroof-pink/60">
        © 2026 Maroof Sweets. All Rights Reserved.
      </div>
    </footer>
  );
}
