import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <Navbar />
        <Hero />
        <Stats />
      </div>
    </main>
  );
}