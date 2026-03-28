'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="pt-32 pb-12 px-6 bg-slate-800 text-white relative overflow-hidden noise-bg mt-24">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary via-brand-soft to-brand-secondary opacity-50" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24 relative z-10">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="font-poppins font-extrabold text-3xl tracking-tighter flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-brand-primary rounded-xl rotate-12 flex items-center justify-center text-white text-sm shadow-lg">B</div>
            BULAND<span className="text-brand-soft font-normal">ACADEMY</span>
          </Link>
          <p className="text-slate-400 leading-relaxed text-lg mb-8">
            Lofty goals, grounded practices. We empower the next generation of digital leaders.
          </p>
          <div className="flex gap-4">
            {['FB', 'TW', 'IG', 'LI'].map((s, i) => (
              <div key={i} className="w-10 h-10 glass-premium border-white/10 bg-white/5 flex items-center justify-center text-xs font-bold hover:bg-brand-primary hover:scale-110 transition-all cursor-pointer">
                {s}
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-xl font-bold mb-8 text-brand-soft uppercase tracking-widest text-sm">Programs</h4>
          <ul className="space-y-4 text-slate-400 font-medium">
            <li><Link href="/services" className="hover:text-white transition-colors">Web Development</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Cybersecurity</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Digital Marketing</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">App Development</Link></li>
          </ul>
        </div>

        <div>
           <h4 className="text-xl font-bold mb-8 text-brand-soft uppercase tracking-widest text-sm">Resources</h4>
           <ul className="space-y-4 text-slate-400 font-medium">
             <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
             <li><Link href="/team" className="hover:text-white transition-colors">Our Team</Link></li>
             <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
             <li><Link href="/contact" className="hover:text-white transition-colors">FAQs</Link></li>
           </ul>
           <div className="mt-8 pt-8 border-t border-white/5 text-xs text-slate-400">
              <p className="mb-2">Email: contact@buland.pk</p>
              <p>Phone: +92938300766</p>
           </div>
        </div>

        <div className="glass-premium p-8 bg-white/5 border-white/10">
           <h4 className="text-sm font-bold mb-6 text-brand-soft uppercase tracking-widest">Newsletter</h4>
           <p className="text-slate-400 text-sm mb-6">Stay updated with our latest sessions and tech trends.</p>
           <div className="flex flex-col gap-3">
              <input type="email" placeholder="email@example.com" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-primary transition-all text-sm" />
              <button className="bg-brand-primary text-white py-3 rounded-xl font-bold shadow-lg hover:bg-brand-primary/80 transition-all">Subscribe</button>
           </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
        <div className="max-w-md">
           <p className="mb-2 italic">"Develop a passion for learning. If you do, you will never cease to grow."</p>
           <p>&copy; {new Date().getFullYear()} Buland Academy. All rights reserved.</p>
        </div>
        <div className="flex gap-8">
           <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
