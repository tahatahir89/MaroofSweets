import React from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton.jsx";

export default function OrderConfirmation() {
  const { orderNumber } = useParams();
  return (
    <div className="max-w-xl mx-auto px-5 py-28 text-center">
      <CheckCircle2 size={56} className="mx-auto text-green-600 mb-5" />
      <h1 className="font-display text-3xl font-semibold">Order placed successfully!</h1>
      <p className="text-maroof-ink/60 mt-3">Your order is now being prepared.</p>
      <div className="mt-6 inline-block bg-maroof-softpink px-5 py-2.5 rounded-full font-mono text-sm">{orderNumber}</div>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <Link to="/orders" className="bg-maroof-red text-white px-6 py-3 rounded-full font-semibold hover:bg-maroof-darkred transition-colors">Track My Order</Link>
        <Link to="/products" className="border border-maroof-red text-maroof-red px-6 py-3 rounded-full font-semibold hover:bg-maroof-softpink transition-colors">Continue Shopping</Link>
      </div>
      <div className="mt-6">
        <WhatsAppButton floating={false} label="Confirm via WhatsApp" message={`Hello Maroof Sweets, I just placed order ${orderNumber}. Could you confirm it for me?`} />
      </div>
    </div>
  );
}
