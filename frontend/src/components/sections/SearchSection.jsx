"use client";

import { useState } from "react";
import { searchMedicine } from "@/services/medicineService";

import MedicineCard from "../cards/MedicineCard";
import AlternativeCard from "../cards/AlternativeCard";

export default function SearchSection() {
  const [medicine, setMedicine] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!medicine.trim()) return;

    try {
      setLoading(true);
      setSearched(true);

      const data = await searchMedicine(medicine);

      setResult(data);
    } catch (error) {
      console.log(error);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-3xl mx-auto px-6">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search medicine..."
          className="flex-1 border border-slate-300 text-slate-600 placeholder:text-slate-400 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
        />

        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {result?.available && <MedicineCard medicine={result.medicine} />}

      {!result?.available && result?.alternatives && (
        <AlternativeCard alternatives={result.alternatives} />
      )}

      {searched && !loading && !result && (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <h3 className="font-semibold text-red-600">Medicine not found</h3>

          <p className="mt-2 text-sm text-slate-600">
            Try another medicine name.
          </p>
        </div>
      )}
    </section>
  );
}
