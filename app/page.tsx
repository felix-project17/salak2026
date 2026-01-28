import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HotelProperties from "@/components/HotelProperties";
import OurServices from "@/components/OurServices";
import History from "@/components/History";
import OurClients from "@/components/OurClients";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. ATTENTION: Penarik perhatian utama */}
      <Hero />
      
      {/* 2. THE PROOF: Tampilkan aset sukses terlebih dahulu */}
      {/* User langsung melihat kualitas manajemen kamu di sini */}
      <HotelProperties />
      <OurServices />
      <History />
      <OurClients />
      <Footer />
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <a 
          href="https://wa.me/6281234567890" 
          className="bg-emerald-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-6 h-6" alt="WA" />
        </a>
      </div>
    </main>
  );
}