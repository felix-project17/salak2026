"use client";
import { motion } from "framer-motion";

export default function History() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070" 
                alt="Hotel Heritage" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Dekorasi Aksen Emas */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-100 -z-0 rounded-full blur-3xl opacity-60" />
          </motion.div>

          {/* TEXT SIDE */}
          <div className="flex-1 space-y-6">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-amber-600 font-semibold tracking-[0.2em] uppercase text-sm"
            >
              Since 1894
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight"
            >
              A Legacy of <br /> Elegance in Bogor
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 leading-relaxed text-lg"
            >
              Berdiri megah di jantung kota Bogor, Hotel Salak Heritage memadukan kemewahan modern dengan sejarah kolonial yang kental. Setiap sudut ruangan menyimpan cerita, memberikan pengalaman menginap yang tidak hanya nyaman, tapi juga berkesan.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }}>
               <button className="border-b-2 border-amber-600 pb-1 text-slate-900 font-bold hover:text-amber-600 transition-colors">
                 Discover Our Story
               </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}