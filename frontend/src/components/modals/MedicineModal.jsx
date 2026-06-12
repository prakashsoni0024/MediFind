"use client";

import { useState } from "react";

export default function MedicineModal({
  open,
  onClose,
  onSubmit,
  pharmacyId,
}) {
  const [formData, setFormData] =
    useState({
      name: "",
      composition: "",
      stock: "",
    });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      pharmacy: pharmacyId,
    });

    setFormData({
      name: "",
      composition: "",
      stock: "",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-2xl font-semibold text-slate-900">
            Add Medicine
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter medicine details for inventory.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 p-6"
        >
          <input
            placeholder="Medicine Name"
            className="w-full rounded-xl border text-slate-500 placeholder:text-slate-400 border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />

          <input
            placeholder="Composition"
            className="w-full rounded-xl border text-slate-500 placeholder:text-slate-400 border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={formData.composition}
            onChange={(e) =>
              setFormData({
                ...formData,
                composition:
                  e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Stock Quantity"
            className="w-full rounded-xl border text-slate-500 placeholder:text-slate-400 border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={formData.stock}
            onChange={(e) =>
              setFormData({
                ...formData,
                stock: e.target.value,
              })
            }
          />

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Save Medicine
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-300 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}