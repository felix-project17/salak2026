import React from "react";
import { MapPin, Wifi, Coffee, Car, Utensils } from "lucide-react";

export default function PropertyDetail({ params }: { params: { slug: string } }) {
  // Nantinya di sini lo bisa ambil data dari database berdasarkan params.slug
  // Untuk sekarang, kita buat UI template yang elegan
  
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section Hotel */}
      <section className="relative h-[60vh] w-full">
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb" 
          className="w-full h-full object-cover"
          alt="Hotel Header"
        />
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="container mx-auto px-4 pb-12 text-white">
            <h1 className="text-4xl md:text-6xl font-serif font-bold uppercase">
              {params.slug.replace(/-/g, ' ')}
            </h1>
            <div className="flex items-center mt-4 text-amber-400">
              <MapPin className="mr-2" />
              <span>Bogor, Indonesia</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Deskripsi */}
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-serif font-bold mb-6 text-slate-900 border-b pb-4">About Property</h2>
          <p className="text-slate-600 leading-relaxed mb-8">
            Experience the perfect blend of modern luxury and local heritage. Our property 
            offers world-class amenities designed to provide comfort and elegance for 
            business and leisure travelers alike.
          </p>
          
          <h3 className="text-xl font-bold mb-6">Key Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Wifi />, label: "Free WiFi" },
              { icon: <Coffee />, label: "Breakfast" },
              { icon: <Car />, label: "Parking" },
              { icon: <Utensils />, label: "Restaurant" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center p-4 bg-slate-50 rounded-2xl text-amber-600">
                {item.icon}
                <span className="text-xs mt-2 text-slate-800 font-bold">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Booking / Location */}
        <div className="bg-slate-50 p-8 rounded-[2.5rem] h-fit sticky top-24 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold mb-4">Location</h3>
          <div className="rounded-2xl overflow-hidden h-48 bg-slate-200 mb-6">
            {/* Embed Google Maps Iframe Here */}
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              Map Preview
            </div>
          </div>
          <button className="w-full bg-amber-500 text-white py-4 rounded-xl font-bold hover:bg-slate-900 transition-all">
            Check Availability
          </button>
        </div>
      </section>
    </main>
  );
}