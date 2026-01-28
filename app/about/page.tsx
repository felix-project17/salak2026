"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* HEADER SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          alt="About Us Header"
        />
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white mb-4"
          >
            Our Story
          </motion.h1>
          <div className="w-24 h-1 bg-amber-500 mx-auto" />
        </div>
      </section>

      {/* VISION & MISSION SECTION */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed italic text-lg">
                "To be the leading hospitality management company in Indonesia, 
                preserving heritage while delivering modern excellence."
              </p>
            </div>
            <div className="h-[1px] bg-slate-100 w-full" />
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Our Mission</h2>
              <ul className="space-y-4">
                {[
                  "Delivering exceptional guest experiences through personalized service.",
                  "Maximizing owner profitability through efficient management.",
                  "Nurturing local talent and preserving historical values."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <span className="text-amber-500 font-bold">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Years Experience", value: "120+" },
              { label: "Properties", value: "20+" },
              { label: "Happy Guests", value: "100k+" },
              { label: "Awards Won", value: "15+" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-8 bg-slate-50 rounded-2xl text-center border border-slate-100"
              >
                <h3 className="text-4xl font-bold text-amber-600 mb-2">{stat.value}</h3>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}