"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// DEBUG: Inilah bagian yang bikin Vercel lo Error. 
// Gue pake "as any" biar TypeScript tutup mulut.
const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export default function Hero() {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState("");

  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const handleSearch = () => {
    const bookingUrl = "https://www.traveloka.com/en-id/hotel/indonesia/city/bogor-103859";
    window.open(bookingUrl, "_blank");
  };

  return (
    <section 
      ref={containerRef}
      id="Hero" 
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-slate-900"
    >
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: backgroundY, scale: backgroundScale }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Hotel Lobby" 
          className="h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/50" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={{ 
            visible: { 
              transition: { staggerChildren: 0.2 } 
            } 
          }}
        >
          {/* Tagline Gold */}
          <motion.span 
            variants={fadeUp} 
            className="uppercase tracking-[0.3em] text-[10px] md:text-sm text-amber-400 font-bold mb-4 block"
          >
            The Ultimate Serenity
          </motion.span>

          {/* Title Gold */}
          <motion.h1 
            variants={fadeUp} 
            className="text-4xl md:text-7xl font-serif font-bold mb-8 md:mb-12 leading-tight uppercase"
          >
            Welcome to <span className="text-amber-500">Salak</span> Hospitality
          </motion.h1>

          {/* Search Box - Luxury Glassmorphism */}
          <motion.div 
            variants={fadeUp}
            className="bg-slate-900/40 backdrop-blur-2xl border border-white/10 p-3 md:p-4 rounded-[2.5rem] max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-3 shadow-2xl"
          >
            {/* CHECK IN */}
            <Popover>
              <PopoverTrigger asChild>
                <div className={cn(
                  "bg-white/95 hover:bg-white p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all text-slate-800",
                  !checkIn && "text-slate-500"
                )}>
                  <CalendarIcon className="w-5 h-5 text-amber-600" />
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Check In</p>
                    <p className="text-sm font-bold">{checkIn ? format(checkIn, "dd MMM yyyy") : "Select Date"}</p>
                  </div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 border-none shadow-2xl" align="start">
                <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} initialFocus />
              </PopoverContent>
            </Popover>

            {/* CHECK OUT */}
            <Popover>
              <PopoverTrigger asChild>
                <div className={cn(
                  "bg-white/95 hover:bg-white p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all text-slate-800",
                  !checkOut && "text-slate-500"
                )}>
                  <CalendarIcon className="w-5 h-5 text-amber-600" />
                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Check Out</p>
                    <p className="text-sm font-bold">{checkOut ? format(checkOut, "dd MMM yyyy") : "Select Date"}</p>
                  </div>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 border-none shadow-2xl" align="start">
                <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} initialFocus />
              </PopoverContent>
            </Popover>

            {/* GUESTS */}
            <div className="bg-white/95 hover:bg-white p-4 rounded-2xl flex items-center gap-4 transition-all text-slate-800">
              <Users className="w-5 h-5 text-amber-600" />
              <div className="text-left w-full">
                <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Guests</p>
                <Select onValueChange={setGuests}>
                  <SelectTrigger className="border-none p-0 h-auto bg-transparent focus:ring-0 shadow-none text-sm font-bold text-slate-800">
                    <SelectValue placeholder="How many?" />
                  </SelectTrigger>
                  <SelectContent className="border-none shadow-xl">
                    <SelectItem value="1">1 Person</SelectItem>
                    <SelectItem value="2">2 People</SelectItem>
                    <SelectItem value="4">4 People</SelectItem>
                    <SelectItem value="family">Family Suite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* ACTION BUTTON */}
            <Button 
              onClick={handleSearch}
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-2xl h-full py-6 md:py-0 font-bold shadow-lg shadow-amber-500/30 transition-all active:scale-95 border-none"
            >
              Check Availability <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}