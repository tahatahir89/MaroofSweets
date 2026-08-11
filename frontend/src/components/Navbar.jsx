import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { itemCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav shadow-card" : "bg-maroof-cream/0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🍰</span>
          <span className="font-display text-2xl font-semibold tracking-tight text-maroof-darkred">
            Maroof <span className="text-maroof-red">Sweets</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover-underline text-sm font-medium tracking-wide text-maroof-ink/80 hover:text-maroof-red transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button aria-label="Search" onClick={() => setSearchOpen((s) => !s)} className="p-2 rounded-full hover:bg-maroof-pink/60 transition-colors">
            <Search size={20} />
          </button>
          <Link to={user ? "/account" : "/login"} aria-label="Account" className="p-2 rounded-full hover:bg-maroof-pink/60 transition-colors hidden sm:block">
            <User size={20} />
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative p-2 rounded-full hover:bg-maroof-pink/60 transition-colors">
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-maroof-red text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          <button className="md:hidden p-2" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={submitSearch} className="max-w-7xl mx-auto px-5 md:px-8 pb-4 animate-fadeUp">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cakes, sweets, pastries..."
            className="w-full rounded-full border border-maroof-pink bg-white px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-maroof-red/40"
          />
        </form>
      )}

      {open && (
        <div className="md:hidden bg-maroof-cream border-t border-maroof-pink/60 px-5 py-4 flex flex-col gap-4 animate-fadeUp">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-base font-medium">
              {link.label}
            </Link>
          ))}
          <Link to={user ? "/account" : "/login"} onClick={() => setOpen(false)} className="text-base font-medium">
            {user ? "My Account" : "Login / Register"}
          </Link>
        </div>
      )}
    </header>
  );
}
