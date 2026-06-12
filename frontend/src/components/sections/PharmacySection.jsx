"use client";

import { useEffect, useState } from "react";

import PharmacyCard from "../cards/PharmacyCard";

import { getPharmacies } from "@/services/pharmacyService";

import MedicineModal from "../modals/MedicineModal";

import {
  createMedicine,
  getMedicines,
  updateStock,
} from "@/services/medicineService";

import InventoryModal from "../modals/InventoryModal";
import StockModal from "../modals/StockModal";

export default function PharmacySection() {
  const [pharmacies, setPharmacies] = useState([]);

  const [openModal, setOpenModal] = useState(false);

  const [selectedPharmacy, setSelectedPharmacy] = useState(null);
  const [inventoryOpen, setInventoryOpen] = useState(false);

  const [stockOpen, setStockOpen] = useState(false);

  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const [inventoryMedicines, setInventoryMedicines] = useState([]);

  useEffect(() => {
    fetchPharmacies();
  }, []);

  const handleViewInventory = async (pharmacy) => {
    setSelectedPharmacy(pharmacy);
    try {
      const data = await getMedicines();

      const filtered = data.medicines.filter(
        (medicine) =>
          medicine.pharmacy === pharmacy._id ||
          medicine.pharmacy?._id === pharmacy._id,
      );

      setInventoryMedicines(filtered);

      setInventoryOpen(true);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdateStockClick = (medicine) => {
    setSelectedMedicine(medicine);

    setStockOpen(true);
  };

  const handleStockUpdate = async (medicineId, stock) => {
    try {
      await updateStock(medicineId, stock);

      const data = await getMedicines();

      const updated = data.medicines.filter(
        (medicine) =>
          medicine.pharmacy === selectedPharmacy?._id ||
          medicine.pharmacy?._id === selectedPharmacy?._id,
      );

      setInventoryMedicines(updated);

      setStockOpen(false);

      alert("Stock Updated");
    } catch (error) {
      console.log(error);
    }
  };
  const handleAddMedicineClick = (pharmacy) => {
    setSelectedPharmacy(pharmacy);
    setOpenModal(true);
  };

  const handleCreateMedicine = async (medicineData) => {
    try {
      const data = await createMedicine(medicineData);

      console.log(data);

      alert("Medicine Added");

      setOpenModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchPharmacies = async () => {
    try {
      const data = await getPharmacies();

      setPharmacies(data.pharmacies);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6 py-12">
      <div className="mb-10 text-center">
        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          Trusted Network
        </span>

        <h2 className="mt-4 text-4xl font-bold text-slate-900">
          Partner Pharmacies
        </h2>

        <p className="mt-3 text-slate-600">
          Find medicines from verified pharmacy partners near you
        </p>
      </div>

      {pharmacies.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pharmacies.map((pharmacy) => (
            <PharmacyCard
              key={pharmacy._id}
              pharmacy={pharmacy}
              onAddMedicine={handleAddMedicineClick}
              onViewInventory={handleViewInventory}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
          <h3 className="text-xl font-semibold text-slate-800">
            No Partner Pharmacies Yet
          </h3>

          <p className="mt-2 text-slate-500">
            Be the first pharmacy to join our healthcare network.
          </p>
        </div>
      )}
      <MedicineModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        pharmacyId={selectedPharmacy?._id}
        onSubmit={handleCreateMedicine}
      />

      <InventoryModal
        open={inventoryOpen}
        onClose={() => setInventoryOpen(false)}
        medicines={inventoryMedicines}
        onUpdateStock={handleUpdateStockClick}
      />

      <StockModal
        open={stockOpen}
        onClose={() => setStockOpen(false)}
        medicine={selectedMedicine}
        onSubmit={handleStockUpdate}
      />
    </section>
  );
}
