"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
  { name: "Bizhotel", logo: "/images/bizhotel.png" },
  { name: "Cozylogo", logo: "/images/cozylogo.png" },
  { name: "hotelramelan", logo: "/images/hotelramelan.png" },
  { name: "Marimo", logo: "/images/marimo.png" },
  { name: "Patrajasa", logo: "/images/patrajasa.png" },
];

// Duplikasi list agar animasi tidak terputus
const scrollingClients = [...clients, ...clients, ...clients];

export default function OurClients() {
  return (
    <section className="py-20 bg-white border-t border-slate-100 overflow-hidden">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sm font-bold tracking-[0.3em] text-slate-400 uppercase"
          >
            Our Trusted Partners & Clients
          </motion.h2>
        </div>

        {/* Infinite Slider Container */}
        <div className="relative flex overflow-hidden max-w-6xl mx-auto">
          {/* Gradient Masking (Kiri & Kanan) agar logo fade-in/out */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          <motion.div 
            className="flex gap-12 md:gap-24 items-center whitespace-nowrap"
            animate={{
              x: ["0%", "-50%"], // Bergerak ke kiri
            }}
            transition={{
              ease: "linear",
              duration: 25, // Atur kecepatan (makin besar makin lambat)
              repeat: Infinity,
            }}
          >
            {scrollingClients.map((client, i) => (
              <motion.div
                key={i}
                className="flex-shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
              >
                <img 
                  src={client.logo} 
                  alt={client.name} 
                  className="h-10 md:h-14 w-auto object-contain"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* WhatsApp Button */}
        <div className="mt-20 text-center">
            <motion.a
                href="https://wa.me/6281234567890"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center bg-red-800 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-red-900 transition-colors"
            >
                <span className="mr-2 text-green-400">●</span> CHAT US
            </motion.a>
        </div>

      </div>
    </section>
  );
}