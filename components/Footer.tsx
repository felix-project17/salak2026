"use client";

import Link from "next/link";
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone, 
  ExternalLink 
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/#Hero" },
    { name: "Our Services", href: "/#OurServices" },
    { name: "Our Properties", href: "/#properties" },
    { name: "About Us", href: "/about" },
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
    { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
    { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* COLUMN 1: BRAND */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-serif font-bold text-white tracking-widest">
              SALAK<span className="text-amber-500 text-sm ml-1 font-sans font-normal uppercase">Hospitality</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Leading hospitality management in Indonesia with over 120 years of heritage. 
              We blend traditional values with modern management excellence.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((soc, i) => (
                <a 
                  key={i} 
                  href={soc.href} 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all duration-300"
                  aria-label={soc.label}
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-sm hover:text-amber-400 transition-colors flex items-center group"
                  >
                    <ExternalLink size={12} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: CONTACT INFO */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="text-amber-500 shrink-0" size={18} />
                <span>Jl. Ir. H. Juanda No. 8, <br />Bogor 16121, West Java, Indonesia</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="text-amber-500 shrink-0" size={18} />
                <span>+62 251 8373 111</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="text-amber-500 shrink-0" size={18} />
                <span>info@salakhospitality.com</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: NEWSLETTER / TAGLINE */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h4 className="text-white font-bold mb-4 text-sm">Join Our Partnership</h4>
            <p className="text-xs text-slate-400 mb-6">
              Ready to elevate your property's performance? Let's discuss your business growth.
            </p>
            <button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 rounded-xl text-xs transition-all uppercase tracking-widest">
              Contact Business Team
            </button>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs uppercase tracking-[0.2em] text-slate-500">
          <p>© {currentYear} SALAK HOSPITALITY MANAGEMENT. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}