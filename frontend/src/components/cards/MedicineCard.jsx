import { FaClinicMedical } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { FiPackage } from "react-icons/fi";

export default function MedicineCard({ medicine }) {

  const handleReserve = () => {
    alert(
      `${medicine.name} reserved successfully at ${medicine.pharmacy?.pharmacyName} for 12 hours`
    );
  };

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">
              {medicine.name}
            </h2>

            <p className="mt-1 text-sm text-blue-100">
              {medicine.composition}
            </p>
          </div>

          <div className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold">
            In Stock
          </div>
        </div>
      </div>

      <div className="p-6">

        <div className="grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <FaClinicMedical className="text-blue-600" />
              <span className="text-sm font-medium text-slate-500">
                Pharmacy
              </span>
            </div>

            <p className="font-bold text-slate-800">
              {medicine.pharmacy?.pharmacyName}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <MdLocationOn className="text-red-500" />
              <span className="text-sm font-medium text-slate-500">
                Location
              </span>
            </div>

            <p className="font-semibold text-slate-700">
              {medicine.pharmacy?.city || "Bhopal"}
            </p>
          </div>

          <div className="rounded-2xl bg-green-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <FiPackage className="text-green-600" />
              <span className="text-sm font-medium text-slate-500">
                Available Stock
              </span>
            </div>

            <p className="text-2xl font-bold text-green-600">
              {medicine.stock}
            </p>
          </div>

        </div>

        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm text-slate-700">
            ✓ Medicine available at{" "}
            <span className="font-semibold">
              {medicine.pharmacy?.pharmacyName}
            </span>
          </p>
        </div>

        {/* Reserve Button */}
        <button
          onClick={handleReserve}
          className="mt-6 w-full rounded-2xl cursor-pointer bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white transition hover:scale-[1.02] hover:shadow-lg"
        >
          Reserve Medicine
        </button>

      </div>
    </div>
  );
}