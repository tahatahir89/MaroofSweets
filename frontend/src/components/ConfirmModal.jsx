import React from "react";
import { AlertTriangle } from "lucide-react";

// Generic confirmation modal for destructive actions. Renders nothing when
// closed, so it's safe to always mount and toggle via the `open` prop.
export default function ConfirmModal({ open, title, message, confirmLabel = "Continue", cancelLabel = "Cancel", danger = false, disabled = false, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} />
      <div className="relative bg-white rounded-xl2 shadow-soft max-w-md w-full p-6 animate-fadeUp">
        <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${danger ? "bg-red-100 text-red-600" : "bg-maroof-softpink text-maroof-red"}`}>
          <AlertTriangle size={20} />
        </div>
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <p className="text-sm text-maroof-ink/60 mt-2">{message}</p>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onCancel} disabled={disabled} className="px-5 py-2.5 rounded-full border border-maroof-pink text-sm font-medium hover:bg-maroof-softpink disabled:opacity-50">
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={disabled}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold text-white disabled:opacity-60 ${danger ? "bg-red-600 hover:bg-red-700" : "bg-maroof-red hover:bg-maroof-darkred"}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
