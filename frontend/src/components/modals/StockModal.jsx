"use client";

import { useState } from "react";

export default function StockModal({
  open,
  onClose,
  medicine,
  onSubmit,
}) {
  const [stock, setStock] = useState(
    medicine?.stock || 0
  );

  if (!open || !medicine) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Update Stock
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Modify available inventory quantity.
          </p>
        </div>

        <div className="p-6">
          <div className="mb-5 rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">
              Medicine
            </p>

            <p className="mt-1 font-medium text-slate-900">
              {medicine.name}
            </p>
          </div>

          <input
            type="number"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value)
            }
            placeholder="Enter stock quantity"
            className="w-full rounded-xl border text-slate-700 placeholder:text-slate-500 border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <div className="mt-6 flex gap-3">
            <button
              onClick={() =>
                onSubmit(
                  medicine._id,
                  Number(stock)
                )
              }
              className="flex-1 rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Save Changes
            </button>

            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-300 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}