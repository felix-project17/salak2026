"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  MapPin,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
  Phone,
  Navigation,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const hotels = [
  {
    id: 1,
    name: "Hotel Salak The Heritage",
    location: "Bogor Tengah, Jawa Barat",
    tag: "Heritage",
    image: "/images/hotel-salak-the-heritage.png",
    promo: true,
    fullDesc: "Hotel Salak The Heritage adalah hotel modern yang kaya akan nilai budaya sejarah. Terletak di pusat kota Bogor, dekat dengan Istana Kepresidenan dan Kebun Raya Bogor.",
    address: "Jl. Ir. H. Juanda No.8, Bogor Tengah, Kota Bogor, Jawa Barat 16121",
    phone: "(0251) 837 3111",
    mapsUrl: "https://maps.google.com/?q=Hotel+Salak+The+Heritage",
  },
  {
    id: 2,
    name: "Salak Boutique Hotel",
    location: "Bogor Tengah, Jawa Barat",
    tag: "Boutique",
    image: "/images/salakboutige.png",
    promo: false,
    fullDesc: "Menawarkan kombinasi desain interior yang stylish dan kenyamanan kontemporer untuk pengalaman menginap yang eksklusif.",
    address: "Jl. Pajajaran No.17, Bogor Tengah, Kota Bogor, Jawa Barat 16128",
    phone: "(0251) 835 0001",
    mapsUrl: "https://maps.google.com/?q=Salak+Boutique+Hotel",
  },
  {
    id: 3,
    name: "Trizara Resorts",
    location: "Lembang, Bandung",
    tag: "Glamping",
    image: "/images/trizararesort.png",
    promo: true,
    fullDesc: "Nikmati kemewahan berkemah (Glamping) di atas bukit Lembang dengan udara sejuk dan pemandangan pegunungan yang menakjubkan.",
    address: "Jl. Pasir Wangi, Lembang, Kabupaten Bandung Barat, Jawa Barat 40391",
    phone: "(022) 8278 0000",
    mapsUrl: "https://maps.google.com/?q=Trizara+Resorts",
  },
  {
    id: 4,
    name: "Cozy Kostel",
    location: "Bogor Tengah, Jawa Barat",
    tag: "City Hotel",
    image: "/images/cozzykostel.png",
    promo: false,
    fullDesc: "Konsep hunian modern yang simpel namun fungsional, ideal bagi profesional muda atau mahasiswa.",
    address: "Kec. Bogor Tengah, Kota Bogor, Jawa Barat",
    phone: "-",
    mapsUrl: "https://maps.google.com/?q=Cozy+Kostel+Bogor",
  },
  {
    id: 5,
    name: "Azka Hotel",
    location: "Bogor, Jawa Barat",
    tag: "Modern",
    image: "/images/azkahotel.png",
    promo: false,
    fullDesc: "Destinasi menginap yang menawarkan kenyamanan dengan harga kompetitif dan akses mudah ke pusat kuliner.",
    address: "Jl. Sudirman, Bogor Tengah, Kota Bogor, Jawa Barat",
    phone: "-",
    mapsUrl: "https://maps.google.com/?q=Azka+Hotel+Bogor",
  },
  {
    id: 6,
    name: "Bening Boutique Hotel",
    location: "Batam, Kepulauan Riau",
    tag: "Boutique",
    image: "/images/bening.png",
    promo: true,
    fullDesc: "Menyajikan pengalaman menginap dengan atmosfer bisnis yang elegan di jantung kota Batam.",
    address: "Pusat Kota Batam, Kepulauan Riau",
    phone: "-",
    mapsUrl: "https://maps.google.com/?q=Bening+Boutique+Hotel+Batam",
  },
  {
    id: 7,
    name: "Queen Garden Hotel",
    location: "Baturraden, Jawa Tengah",
    tag: "Resort",
    image: "/images/quuen.png",
    promo: false,
    fullDesc: "Resort keluarga yang sempurna di lereng Gunung Slamet, menawarkan ketenangan dan udara pegunungan yang segar.",
    address: "Kawasan Wisata Baturraden, Kabupaten Banyumas, Jawa Tengah 53151",
    phone: "-",
    mapsUrl: "https://maps.google.com/?q=Queen+Garden+Hotel+Baturraden",
  },
];

export default function HotelProperties() {
  const [selectedHotel, setSelectedHotel] = React.useState<(typeof hotels)[0] | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <section id="properties" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-amber-600 font-bold tracking-[0.3em] uppercase text-xs"
          >
            Our Hotels
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mt-3">Iconic Properties</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="relative group max-w-[98%] mx-auto">
          {/* Nav Arrows */}
          <button 
            onClick={scrollPrev}
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-30 bg-white/90 text-amber-600 p-4 rounded-full shadow-2xl hover:bg-amber-500 hover:text-white transition-all hidden md:block border border-amber-100"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="overflow-hidden rounded-[2.5rem]" ref={emblaRef}>
            <div className="flex -ml-6">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] pl-6">
                  <Card 
                    onClick={() => setSelectedHotel(hotel)}
                    className="relative h-[580px] overflow-hidden rounded-[2.5rem] cursor-pointer border-none shadow-xl group/card"
                  >
                    <CardContent className="p-0 h-full relative">
                      {/* RECOMMENDED BADGE */}
                      {hotel.promo && (
                        <div className="absolute top-6 right-6 z-20 bg-amber-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                          <Star size={12} fill="white" /> RECOMMENDED
                        </div>
                      )}

                      {/* IMAGE WITH ZOOM HOVER */}
                      <div className="absolute inset-0 overflow-hidden">
                        <img 
                          src={hotel.image} 
                          alt={hotel.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover/card:scale-110"
                        />
                      </div>

                      {/* LUXURY GRADIENT */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-90" />

                      {/* TEXT CONTENT */}
                      <div className="absolute bottom-0 p-10 text-white w-full z-10">
                        <span className="bg-amber-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase mb-4 inline-block tracking-widest shadow-md">
                          {hotel.tag}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2 group-hover/card:text-amber-400 transition-colors uppercase leading-tight">
                          {hotel.name}
                        </h3>
                        <div className="flex items-center text-slate-300 text-sm mb-8">
                          <MapPin size={16} className="mr-2 text-amber-500" /> {hotel.location}
                        </div>
                        <Button className="w-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-amber-500 hover:border-amber-500 text-white rounded-2xl font-bold py-7 transition-all">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={scrollNext}
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-30 bg-white/90 text-amber-600 p-4 rounded-full shadow-2xl hover:bg-amber-500 hover:text-white transition-all hidden md:block border border-amber-100"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* --- MODAL DETAIL --- */}
        <AnimatePresence>
          {selectedHotel && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setSelectedHotel(null)}
              />

              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="fixed inset-0 m-auto z-[101] bg-white rounded-[2.5rem] max-w-5xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedHotel(null)} 
                  className="absolute top-6 right-6 z-50 bg-slate-100 hover:bg-amber-500 hover:text-white p-3 rounded-full transition-all shadow-md"
                >
                  <X size={24} />
                </button>

                {/* LEFT SIDE: IMAGE */}
                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <img src={selectedHotel.image} className="w-full h-full object-cover" alt={selectedHotel.name} />
                </div>

                {/* RIGHT SIDE: CONTENT */}
                <div className="md:w-1/2 p-10 md:p-14 overflow-y-auto">
                  <span className="text-amber-600 font-bold uppercase text-xs tracking-[0.2em]">{selectedHotel.tag}</span>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mt-2 mb-8 uppercase leading-tight">
                    {selectedHotel.name}
                  </h2>
                  
                  <div className="text-slate-600 leading-relaxed mb-10 border-l-4 border-amber-500 pl-6 italic">
                    {selectedHotel.fullDesc}
                  </div>

                  <div className="space-y-6">
                    <div className="flex gap-5 items-start">
                      <div className="bg-amber-50 p-3 rounded-xl text-amber-600 shadow-sm"><MapPin size={22} /></div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Address</p>
                        <p className="text-sm text-slate-800 font-medium leading-snug">{selectedHotel.address}</p>
                      </div>
                    </div>
                    <div className="flex gap-5 items-start">
                      <div className="bg-amber-50 p-3 rounded-xl text-amber-600 shadow-sm"><Phone size={22} /></div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                        <p className="text-sm text-slate-800 font-medium">{selectedHotel.phone}</p>
                      </div>
                    </div>
                  </div>

                  <Button asChild className="w-full mt-12 bg-slate-900 hover:bg-amber-600 text-white py-8 rounded-2xl font-bold text-lg transition-all shadow-xl">
                    <a href={selectedHotel.mapsUrl} target="_blank" rel="noopener noreferrer">
                      View on Maps <Navigation size={22} className="ml-3" />
                    </a>
                  </Button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}