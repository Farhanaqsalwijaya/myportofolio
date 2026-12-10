import Navbar from "../components/layout/Navbar";
import Services from "../components/sections/Services";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <div className="mt-12 md:mt-20">
          <Services />
        </div>
      </div>
    </main>
  );
}