"use client";
import { motion } from "framer-motion";
import { Utensils, Waves, Briefcase, Sparkles } from "lucide-react";

export default function Services() {
  const services = [
    { title: "Fine Dining", icon: <Utensils />, size: "md:col-span-2", bg: "bg-slate-900 text-white" },
    { title: "Pool & Spa", icon: <Waves />, size: "md:col-span-1", bg: "bg-amber-50" },
    { title: "Meeting Rooms", icon: <Briefcase />, size: "md:col-span-1", bg: "bg-slate-100" },
    { title: "Wedding Hall", icon: <Sparkles />, size: "md:col-span-2", bg: "bg-amber-600 text-white" },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 0.98 }}
              className={`p-8 rounded-3xl flex flex-col justify-between ${s.size} ${s.bg} shadow-sm border border-black/5`}
            >
              <div className="p-3 w-fit rounded-full bg-white/20 backdrop-blur-md">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold tracking-tight">{s.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}