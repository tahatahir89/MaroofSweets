import React from "react";
import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/orders", label: "Orders" },
  { to: "/admin/categories", label: "Categories" },
  { to: "/admin/delivery", label: "Delivery Zones" },
  { to: "/admin/messages", label: "Messages" },
];

export default function AdminLayout({ children, title }) {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 grid md:grid-cols-[200px_1fr] gap-8">
      <nav className="flex md:flex-col gap-1 overflow-x-auto">
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap ${isActive ? "bg-maroof-red text-white" : "text-maroof-ink/70 hover:bg-maroof-softpink"}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div>
        <h1 className="font-display text-2xl font-semibold mb-6">{title}</h1>
        {children}
      </div>
    </div>
  );
}
