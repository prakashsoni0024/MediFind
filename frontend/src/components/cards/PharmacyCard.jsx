

export default function PharmacyCard({
  pharmacy,
  onAddMedicine,
 onViewInventory
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <h3 className="text-xl font-semibold text-slate-900">
          {pharmacy.pharmacyName}
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          Owner: {pharmacy.ownerName}
        </p>

        <p className="mt-1 text-sm text-slate-500">
          {pharmacy.city}
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <button
         onClick={() => onAddMedicine(pharmacy)}
         className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700">
          Add Medicine
        </button>

        <button 
        onClick={() => onViewInventory(pharmacy)}
        className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
          Inventory
        </button>
      </div>
    </div>
  );
}