"use client";

import { useState } from "react";


export default function PharmacyModal({
  open,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    pharmacyName: "",
    ownerName: "",
    city: "",
    address: "",
    phone: "",
  });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);

    setFormData({
      pharmacyName: "",
      ownerName: "",
      city: "",
      address: "",
      phone: "",
    });
  };

 return (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
    <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden">
      
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-5">
        <h2 className="text-2xl font-bold text-white">
          Register Pharmacy
        </h2>
        <p className="mt-1 text-sm text-blue-100">
          Add your pharmacy details
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 p-6"
      >
        <input
          placeholder="Pharmacy Name"
          className="w-full rounded-xl border text-slate-600 placeholder:text-slate-400  border-slate-600 bg-slate-50 p-3 transition-all outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          value={formData.pharmacyName}
          onChange={(e) =>
            setFormData({
              ...formData,
              pharmacyName: e.target.value,
            })
          }
        />

        <input
          placeholder="Owner Name"
          className="w-full rounded-xl border text-slate-600 placeholder:text-slate-400  border-slate-600 bg-slate-50 p-3 transition-all outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          value={formData.ownerName}
          onChange={(e) =>
            setFormData({
              ...formData,
              ownerName: e.target.value,
            })
          }
        />

        <input
          placeholder="City"
          className="w-full rounded-xl border text-slate-600 placeholder:text-slate-400  border-slate-600 bg-slate-50 p-3 transition-all outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          value={formData.city}
          onChange={(e) =>
            setFormData({
              ...formData,
              city: e.target.value,
            })
          }
        />

        <input
          placeholder="Address"
          className="w-full rounded-xl border text-slate-600 placeholder:text-slate-400  border-slate-600 bg-slate-50 p-3 transition-all outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          value={formData.address}
          onChange={(e) =>
            setFormData({
              ...formData,
              address: e.target.value,
            })
          }
        />

        <input
          placeholder="Phone"
          className="w-full rounded-xl border text-slate-600 placeholder:text-slate-400  border-slate-600 bg-slate-50 p-3 transition-all outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          value={formData.phone}
          onChange={(e) =>
            setFormData({
              ...formData,
              phone: e.target.value,
            })
          }
        />

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Register
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-300 bg-white py-3 font-semibold text-slate-700 transition-all hover:bg-slate-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
);
}