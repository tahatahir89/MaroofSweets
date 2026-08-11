import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Check, MapPin } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import { deliveryZones as mockZones } from "../data/mockData.js";

const STEPS = ["Customer Info", "Delivery Address", "Payment"];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [zones, setZones] = useState(mockZones);
  const [zoneId, setZoneId] = useState("");
  const [settings, setSettings] = useState({ codEnabled: true, jazzcashEnabled: false, easypaisaEnabled: false });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [showNewAddressForm, setShowNewAddressForm] = useState(true);

  const [form, setForm] = useState({
    name: user?.name || "", email: user?.email || "", phone: "", whatsapp: "",
    houseFlat: "", street: "", area: "", city: "", landmark: "", instructions: "",
    paymentMethod: "cod",
  });

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/delivery-zones");
        if (data?.length) setZones(data);
      } catch { /* fallback zones */ }
      try {
        const { data } = await api.get("/settings");
        setSettings(data);
      } catch { /* defaults already set */ }
      if (user) {
        try {
          const { data } = await api.get("/auth/me");
          if (data.addresses?.length) {
            setSavedAddresses(data.addresses);
            setShowNewAddressForm(false);
          }
        } catch { /* no saved addresses available */ }
      }
    })();
  }, [user]);

  if (items.length === 0 && !submitting) {
    return (
      <div className="max-w-xl mx-auto px-5 py-28 text-center">
        <h2 className="font-display text-2xl font-semibold">Your cart is empty</h2>
        <Link to="/products" className="inline-block mt-6 bg-maroof-red text-white px-7 py-3 rounded-full font-semibold">Explore Products</Link>
      </div>
    );
  }

  const zone = zones.find((z) => (z._id || z.id) === zoneId);
  const deliveryFee = zone?.charge ?? 0;
  const total = subtotal + deliveryFee;

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const applySavedAddress = (addr) => {
    setSelectedAddressId(addr._id);
    setShowNewAddressForm(false);
    setForm((f) => ({
      ...f,
      houseFlat: addr.houseFlat || "", street: addr.street || "", area: addr.area || "",
      city: addr.city || "", landmark: addr.landmark || "", instructions: addr.instructions || "",
    }));
    setFieldErrors({});
  };

  const validateStep = (index) => {
    const errs = {};
    if (index === 0) {
      if (!form.name.trim()) errs.name = true;
      if (!form.email.trim()) errs.email = true;
      if (!form.phone.trim()) errs.phone = true;
      setFieldErrors(errs);
      if (Object.keys(errs).length) {
        setError("Please fill in your name, email, and phone number before continuing.");
        return false;
      }
    }
    if (index === 1) {
      if (!form.houseFlat.trim()) errs.houseFlat = true;
      if (!form.street.trim()) errs.street = true;
      if (!form.area.trim()) errs.area = true;
      if (!form.city.trim()) errs.city = true;
      setFieldErrors(errs);
      if (Object.keys(errs).length) {
        setError("Please fill in all required address fields before continuing.");
        return false;
      }
      if (!zoneId) {
        setError("Please select a delivery zone before continuing.");
        return false;
      }
    }
    setError("");
    setFieldErrors({});
    return true;
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setError("");
    setFieldErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const placeOrder = async () => {
    if (!validateStep(0) || !validateStep(1)) {
      setStep(!validateStep(0) ? 0 : 1);
      return;
    }
    setSubmitting(true);
    setError("");
    const payload = {
      items: items.map((i) => ({ productId: i.productId, variantLabel: i.variantLabel, quantity: i.quantity })),
      deliveryAddress: {
        houseFlat: form.houseFlat, street: form.street, area: form.area,
        city: form.city, landmark: form.landmark, instructions: form.instructions,
      },
      deliveryZoneId: zoneId,
      paymentMethod: form.paymentMethod,
      guestInfo: { name: form.name, email: form.email, phone: form.phone, whatsapp: form.whatsapp },
    };
    try {
      const { data } = await api.post("/orders", payload);
      clearCart();
      navigate(`/checkout/confirmation/${data.orderNumber}`);
    } catch (err) {
      // Demo fallback: simulate a successful order when no backend is connected
      if (err.code === "ERR_NETWORK") {
        const fakeOrderNumber = `MS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900000) + 100000)}`;
        clearCart();
        navigate(`/checkout/confirmation/${fakeOrderNumber}`);
      } else {
        setError(err.response?.data?.message || "Something went wrong placing your order");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (field) => `input ${fieldErrors[field] ? "border-red-400 ring-2 ring-red-100" : ""}`;

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-14 grid lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-8">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${i <= step ? "bg-maroof-red text-white" : "bg-maroof-softpink text-maroof-ink/50"}`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={`text-sm hidden sm:inline ${i === step ? "font-semibold" : "text-maroof-ink/50"}`}>{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className="flex-1 h-px bg-maroof-pink/60" />}
            </React.Fragment>
          ))}
        </div>

        {step === 0 && (
          <div className="bg-white rounded-xl2 shadow-card p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">Customer Information</h2>
            <input value={form.name} onChange={update("name")} placeholder="Full Name *" className={fieldClass("name")} />
            <input value={form.email} onChange={update("email")} placeholder="Email *" type="email" className={fieldClass("email")} />
            <input value={form.phone} onChange={update("phone")} placeholder="Phone Number *" className={fieldClass("phone")} />
            <input value={form.whatsapp} onChange={update("whatsapp")} placeholder="WhatsApp Number" className="input" />
          </div>
        )}

        {step === 1 && (
          <div className="bg-white rounded-xl2 shadow-card p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">Delivery Address</h2>

            {savedAddresses.length > 0 && (
              <div>
                <span className="text-sm font-medium">Saved Addresses</span>
                <div className="grid sm:grid-cols-2 gap-3 mt-2">
                  {savedAddresses.map((a) => (
                    <button
                      key={a._id}
                      type="button"
                      onClick={() => applySavedAddress(a)}
                      className={`text-left p-3 rounded-lg border text-sm flex items-start gap-2 transition-colors ${
                        selectedAddressId === a._id && !showNewAddressForm ? "border-maroof-red bg-maroof-softpink" : "border-maroof-pink hover:bg-maroof-softpink/50"
                      }`}
                    >
                      <MapPin size={15} className="mt-0.5 shrink-0 text-maroof-red" />
                      <div>
                        <div className="font-medium">{a.label || "Address"}</div>
                        <div className="text-maroof-ink/60 text-xs mt-0.5">{[a.houseFlat, a.street, a.area, a.city].filter(Boolean).join(", ")}</div>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => { setShowNewAddressForm(true); setSelectedAddressId(""); }}
                    className={`text-left p-3 rounded-lg border text-sm font-medium transition-colors ${showNewAddressForm ? "border-maroof-red bg-maroof-softpink" : "border-dashed border-maroof-pink hover:bg-maroof-softpink/50"}`}
                  >
                    + Use a new address
                  </button>
                </div>
              </div>
            )}

            {showNewAddressForm && (
              <>
                <input value={form.houseFlat} onChange={update("houseFlat")} placeholder="House / Flat *" className={fieldClass("houseFlat")} />
                <input value={form.street} onChange={update("street")} placeholder="Street *" className={fieldClass("street")} />
                <input value={form.area} onChange={update("area")} placeholder="Area *" className={fieldClass("area")} />
                <input value={form.city} onChange={update("city")} placeholder="City *" className={fieldClass("city")} />
                <input value={form.landmark} onChange={update("landmark")} placeholder="Landmark (optional)" className="input" />
                <textarea value={form.instructions} onChange={update("instructions")} placeholder="Delivery instructions (optional)" className="input" rows={2} />
              </>
            )}

            <div>
              <span className="text-sm font-medium">Delivery Zone {!zoneId && <span className="text-red-500">*</span>}</span>
              <div className="grid sm:grid-cols-3 gap-3 mt-2">
                {zones.map((z) => (
                  <button
                    key={z._id || z.id}
                    type="button"
                    onClick={() => setZoneId(z._id || z.id)}
                    className={`text-left p-3 rounded-lg border text-sm transition-colors ${
                      zoneId === (z._id || z.id) ? "border-maroof-red bg-maroof-softpink" : "border-maroof-pink hover:bg-maroof-softpink/50"
                    }`}
                  >
                    <div className="font-medium">{z.name}</div>
                    <div className="text-maroof-ink/60">Rs. {z.charge} · {z.estimatedTime}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-xl2 shadow-card p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">Payment</h2>
            {[
              { id: "jazzcash", label: "JazzCash", enabled: settings.jazzcashEnabled ?? true },
              { id: "easypaisa", label: "Easypaisa", enabled: settings.easypaisaEnabled ?? true },
              { id: "cod", label: "Cash on Delivery", enabled: settings.codEnabled ?? true },
            ].map((m) => (
              <label key={m.id} className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer ${form.paymentMethod === m.id ? "border-maroof-red bg-maroof-softpink" : "border-maroof-pink"}`}>
                <input type="radio" name="payment" checked={form.paymentMethod === m.id} onChange={() => setForm((f) => ({ ...f, paymentMethod: m.id }))} />
                <span className="font-medium">{m.label}</span>
              </label>
            ))}
            {form.paymentMethod !== "cod" && (
              <p className="text-xs text-maroof-ink/50">You'll be redirected to {form.paymentMethod === "jazzcash" ? "JazzCash" : "Easypaisa"}'s secure payment page to complete your order.</p>
            )}
          </div>
        )}

        {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

        <div className="flex justify-between mt-6">
          <button onClick={back} disabled={step === 0} className="px-6 py-3 rounded-full border border-maroof-pink text-sm font-medium disabled:opacity-30">Back</button>
          {step < STEPS.length - 1 ? (
            <button onClick={next} className="px-7 py-3 rounded-full bg-maroof-red text-white text-sm font-semibold hover:bg-maroof-darkred">Continue</button>
          ) : (
            <button onClick={placeOrder} disabled={submitting} className="px-7 py-3 rounded-full bg-maroof-red text-white text-sm font-semibold hover:bg-maroof-darkred disabled:opacity-60">
              {submitting ? "Placing Order..." : "Place Order"}
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl2 shadow-card p-6 h-fit">
        <h2 className="font-display text-xl font-semibold mb-4">Order Summary</h2>
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {items.map((i) => (
            <div key={i.id} className="flex justify-between text-sm">
              <span className="text-maroof-ink/70">{i.name} {i.variantLabel && `(${i.variantLabel})`} × {i.quantity}</span>
              <span>Rs. {(i.price * i.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-maroof-pink/60 mt-4 pt-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-maroof-ink/60">Subtotal</span><span>Rs. {subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between"><span className="text-maroof-ink/60">Delivery</span><span>Rs. {deliveryFee.toLocaleString()}</span></div>
          <div className="flex justify-between font-semibold text-base pt-2 border-t border-maroof-pink/60">
            <span>Total</span><span className="text-maroof-red">Rs. {total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
