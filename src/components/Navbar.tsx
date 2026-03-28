'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 px-8 py-4 transition-all duration-500 ${
        scrolled ? 'glass-premium py-3 rounded-full' : 'bg-transparent'
      } flex justify-between items-center`}
    >
      <Link href="/" className="font-poppins font-extrabold text-2xl tracking-tighter flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-primary rounded-lg rotate-12 flex items-center justify-center text-white text-xs">B</div>
        BULAND<span className="text-brand-primary font-normal">ACADEMY</span>
      </Link>
      
      <div className="hidden lg:flex items-center gap-6">
        <Link href="/services" className="text-sm font-bold text-slate-600 hover:text-brand-primary transition-colors">Services</Link>
        <Link href="/team" className="text-sm font-bold text-slate-600 hover:text-brand-primary transition-colors">Team</Link>
        <Link href="/about" className="text-sm font-bold text-slate-600 hover:text-brand-primary transition-colors">About Us</Link>
        <Link href="/contact" className="text-sm font-bold text-slate-600 hover:text-brand-primary transition-colors">Contact</Link>
        <Link href="#contact" className="bg-brand-primary text-white px-8 py-2.5 rounded-full font-bold shadow-lg hover:scale-105 transition-transform ml-4">
          Join Now
        </Link>
      </div>
    </motion.nav>
  );
}
