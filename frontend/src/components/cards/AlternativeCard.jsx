import { MdLocalPharmacy } from "react-icons/md";
import { FiPackage } from "react-icons/fi";
import { MdLocationOn } from "react-icons/md";

export default function AlternativeCard({ alternatives }) {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-xl">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white">
        <span className="rounded-full bg-white/20 px-3 py-1 text-sm backdrop-blur">
          Not Available
        </span>

        <h2 className="mt-4 text-3xl font-bold">Alternative Medicines Found</h2>

        <p className="mt-2 text-amber-100">
          The requested medicine is currently unavailable. These alternatives
          are available nearby.
        </p>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {alternatives.map((medicine) => (
            <div
              key={medicine._id}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {medicine.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {medicine.composition}
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                  In Stock
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl bg-blue-50 p-3">
                  <div className="flex items-center gap-2">
                    <MdLocalPharmacy className="text-blue-600" />

                    <span className="font-semibold text-slate-800">
                      {medicine.pharmacy?.pharmacyName}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    {medicine.pharmacy?.address}
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-3">
                  <div className="flex items-center gap-2">
                    <FiPackage className="text-green-600" />

                    <span className="font-semibold text-green-700">
                      {medicine.stock} Units
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    Available Right Now
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-medium text-amber-700">
            {alternatives.length} alternative
            {alternatives.length > 1 ? " medicines are" : " medicine is"}{" "}
            currently available in partner pharmacies.
          </p>
        </div>
      </div>
    </div>
  );
}
