import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import api from "../../api/axios.js";
import AdminLayout from "./AdminLayout.jsx";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(data);
    } catch {
      setError("Could not load categories — check that the backend is running and connected.");
    }
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/categories", form);
      setForm({ name: "", slug: "", description: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      load();
    } catch {
      setError("Delete failed");
    }
  };

  return (
    <AdminLayout title="Categories">
      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
      <form onSubmit={submit} className="bg-white rounded-xl2 shadow-card p-5 grid sm:grid-cols-3 gap-3 mb-8">
        <input required placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" />
        <input required placeholder="Slug" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} className="input" />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="input" />
        <button className="sm:col-span-3 bg-maroof-red text-white rounded-full py-2.5 font-semibold text-sm hover:bg-maroof-darkred">Add Category</button>
      </form>
      <div className="grid sm:grid-cols-2 gap-4">
        {categories.map((c) => (
          <div key={c._id} className="bg-white rounded-xl2 shadow-card p-4 flex justify-between items-center">
            <div>
              <div className="font-medium">{c.name}</div>
              <div className="text-xs text-maroof-ink/50">{c.slug}</div>
            </div>
            <button onClick={() => remove(c._id)} className="text-maroof-ink/40 hover:text-red-600"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
