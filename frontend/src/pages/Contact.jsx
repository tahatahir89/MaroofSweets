import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import api from "../api/axios.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await api.post("/messages", form);
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err.response?.data?.message || "Could not send your message. Please try again.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-16 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="font-display text-3xl font-semibold mb-6">Get in Touch</h1>
        <div className="space-y-4 text-sm text-maroof-ink/70">
          <div className="flex items-center gap-3"><Phone size={17} className="text-maroof-red" /> +92 3XX XXXXXXX (configure in settings)</div>
          <div className="flex items-center gap-3"><Mail size={17} className="text-maroof-red" /> hello@maroofsweets.com</div>
          <div className="flex items-center gap-3"><MapPin size={17} className="text-maroof-red" /> Bakery address (configure in settings)</div>
          <div className="flex items-center gap-3"><Clock size={17} className="text-maroof-red" /> 10:00 AM – 11:00 PM, daily</div>
        </div>
        <div className="mt-6">
          <WhatsAppButton floating={false} label="Chat on WhatsApp" message="Hello Maroof Sweets, I have a question." />
        </div>
        <div className="mt-8 rounded-xl2 overflow-hidden shadow-card aspect-video bg-maroof-softpink flex items-center justify-center text-sm text-maroof-ink/40">
          Google Maps embed goes here (configure bakery location)
        </div>
      </div>

      <form onSubmit={submit} className="bg-white rounded-xl2 shadow-card p-7 space-y-4 h-fit">
        <h2 className="font-display text-xl font-semibold mb-2">Send us a Message</h2>
        {status === "sent" ? (
          <p className="text-green-700 text-sm">Your message has been sent successfully. We'll get back to you soon.</p>
        ) : (
          <>
            <input required placeholder="Name" value={form.name} onChange={update("name")} className="input" disabled={status === "sending"} />
            <input required type="email" placeholder="Email" value={form.email} onChange={update("email")} className="input" disabled={status === "sending"} />
            <input placeholder="Phone (optional)" value={form.phone} onChange={update("phone")} className="input" disabled={status === "sending"} />
            <textarea required placeholder="Message" rows={4} value={form.message} onChange={update("message")} className="input" disabled={status === "sending"} />
            {status === "error" && <p className="text-sm text-red-600">{error}</p>}
            <button disabled={status === "sending"} className="w-full bg-maroof-red text-white py-3 rounded-full font-semibold hover:bg-maroof-darkred transition-colors disabled:opacity-60">
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}
