import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await register(form);
    if (res.success) navigate("/account");
    else setError(res.message);
  };

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <h1 className="font-display text-3xl font-semibold text-center mb-8">Create Account</h1>
      <form onSubmit={submit} className="bg-white rounded-xl2 shadow-card p-7 space-y-4">
        <input required placeholder="Full Name" value={form.name} onChange={update("name")} className="input" />
        <input required type="email" placeholder="Email" value={form.email} onChange={update("email")} className="input" />
        <input required placeholder="Phone Number" value={form.phone} onChange={update("phone")} className="input" />
        <input required type="password" placeholder="Password" value={form.password} onChange={update("password")} className="input" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="w-full bg-maroof-red text-white py-3 rounded-full font-semibold hover:bg-maroof-darkred transition-colors disabled:opacity-60">
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p className="text-center text-sm text-maroof-ink/60 mt-5">
        Already have an account? <Link to="/login" className="text-maroof-red hover-underline">Login</Link>
      </p>
    </div>
  );
}
