export default function Navbar({ onOpenPharmacy }) {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-extrabold text-blue-600">
          MediFind
        </h1>

        <button
          onClick={onOpenPharmacy}
          className="rounded-xl bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
        >
          Pharmacy Partner
        </button>
      </div>
    </nav>
  );
}