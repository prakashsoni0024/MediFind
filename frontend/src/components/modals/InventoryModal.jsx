"use client";

export default function InventoryModal({
  open,
  onClose,
  medicines,
  onUpdateStock,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">
              Inventory
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage medicine stock levels
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
        </div>

        <div className="space-y-4 p-6">
          {medicines.length > 0 ? (
            medicines.map((medicine) => (
              <div
                key={medicine._id}
                className="rounded-xl border border-slate-200 bg-white p-4 transition hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {medicine.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Stock: {medicine.stock}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      onUpdateStock(medicine)
                    }
                    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    Update Stock
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <p className="text-slate-500">
                No medicines available in inventory.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}