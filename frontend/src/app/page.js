"use client";

import { useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/sections/HeroSection";
import SearchSection from "@/components/sections/SearchSection";

import PharmacyModal from "@/components/modals/PharmacyModal";

import { createPharmacy } from "@/services/pharmacyService";

import PharmacySection from "@/components/sections/PharmacySection";

import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [openModal, setOpenModal] = useState(false);

  const handleRegisterPharmacy = async (formData) => {
    try {
      const data = await createPharmacy(formData);

      console.log(data);

      toast.success("Pharmacy Registered Successfully!");

      setOpenModal(false);
    } catch (error) {
      console.log(error);
      toast.error("Failed to Register Pharmacy");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
      <Navbar onOpenPharmacy={() => setOpenModal(true)} />

      <HeroSection />

      <SearchSection />

      <PharmacySection />

      <Footer />

      <PharmacyModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleRegisterPharmacy}
      />
    </div>
  );
}
