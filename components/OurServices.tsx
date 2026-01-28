"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  CloudDownload, 
  UserCircle2, 
  PlayCircle, 
  LayoutDashboard,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: 1,
    title: "FEASIBILITY STUDY",
    icon: <CloudDownload className="w-10 h-10" />,
    shortDesc: "Comprehensive evaluation and potential analysis of your planned project.",
    fullDesc: "One of the services provided by HOMS is to help prepare a Feasibility Study. Feasibility study is the result of an evaluation and potential analysis of the proposed or planned project. This analysis is based on an extensive and detailed investigation and study conducted by a competent team in the field. The analysis includes several aspects, namely Market and Marketing, Management, Finance and Technical. The results of this analysis will come to the conclusion of whether the proposed or planned project is feasible or not.",
  },
  {
    id: 2,
    title: "HOTEL PLANNING AND DESIGN",
    icon: <UserCircle2 className="w-10 h-10" />,
    shortDesc: "Strategic layout and aesthetic conceptualization for modern hospitality.",
    fullDesc: "We provide comprehensive planning and design services to ensure your hotel project is both functional and visually stunning. Our team works on space optimization, interior concepts, and architectural flow that aligns with your brand identity and market expectations.",
  },
  {
    id: 3,
    title: "PRE OPENING",
    icon: <PlayCircle className="w-10 h-10" />,
    shortDesc: "Setting up the foundation for a successful and smooth hotel launch.",
    fullDesc: "Our Pre-Opening service covers everything needed before the first guest arrives. This includes staff recruitment, standard operating procedures (SOP) development, marketing strategies, and system setups to ensure a flawless grand opening.",
  },
  {
    id: 4,
    title: "HOTEL MANAGEMENT",
    icon: <LayoutDashboard className="w-10 h-10" />,
    shortDesc: "Daily operational excellence to maximize profit and guest satisfaction.",
    fullDesc: "We take the lead in managing your hotel's daily operations. From financial management to guest services and maintenance, we ensure the property reaches its full potential in terms of revenue and reputation.",
  },
];

export default function OurServices() {
  const [selectedService, setSelectedService] = React.useState<typeof services[0] | null>(null);

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Header Animation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Services</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mt-2">OUR EXPERTISE</h2>
        </motion.div>

        {/* 4 Cards Grid - Sesuaikan dengan Gambar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -15 }}
              onClick={() => setSelectedService(service)}
              className="bg-white rounded-[2rem] p-10 flex flex-col items-center text-center shadow-xl hover:shadow-2xl transition-all cursor-pointer border border-slate-50 group"
            >
              {/* Green Circle Icon - Identik dengan gambar */}
              <div className="w-24 h-24 bg-emerald-600 text-white rounded-full flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-sm md:text-base font-black text-slate-800 leading-tight uppercase tracking-tight mb-4 min-h-[3rem] flex items-center">
                {service.title}
              </h3>

              <div className="mt-auto pt-4 flex items-center text-emerald-600 font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight size={14} className="ml-2" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- MODAL DETAIL --- */}
        <AnimatePresence>
          {selectedService && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedService(null)}
              />

              <motion.div 
                initial={{ scale: 0.8, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 40 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed inset-0 m-auto z-[101] bg-white rounded-[3rem] max-w-2xl h-fit max-h-[85vh] overflow-hidden shadow-2xl p-10 md:p-14"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedService(null)}
                  className="absolute top-8 right-8 bg-slate-100 hover:bg-emerald-600 hover:text-white p-2 rounded-full transition-all"
                >
                  <X size={20} />
                </button>

                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-emerald-600 text-white rounded-full flex items-center justify-center mb-8 shadow-xl">
                    {selectedService.icon}
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-6 leading-tight uppercase tracking-tighter">
                    {selectedService.title}
                  </h2>
                  
                  <div className="w-16 h-1 bg-emerald-600 rounded-full mb-8" />
                  
                  <div className="overflow-y-auto max-h-[40vh] px-4">
                    <p className="text-slate-600 leading-relaxed text-base md:text-lg italic">
                      {selectedService.fullDesc}
                    </p>
                  </div>

                  <Button 
                    onClick={() => setSelectedService(null)}
                    className="mt-12 bg-slate-900 hover:bg-emerald-600 text-white px-10 py-7 rounded-2xl font-bold uppercase tracking-widest text-xs transition-all shadow-lg"
                  >
                    Got It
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