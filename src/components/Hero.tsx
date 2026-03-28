'use client';

'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[110vh] flex items-center justify-center px-6 overflow-hidden noise-bg">
      {/* Optimized Background Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -right-[5%] w-[40rem] h-[40rem] bg-brand-primary/5 blur-[120px] rounded-full"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#FFFDF5_90%)] opacity-80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-20">
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-sm font-bold uppercase tracking-widest mb-8"
          >
            Skillful Buland
          </motion.div>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-poppins font-extrabold leading-[1.05] text-slate-800 mb-8 text-balance"
          >
            Unlock your <span className="relative inline-block text-brand-primary">
              potential
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute -bottom-2 left-0 h-2 bg-brand-soft/50 -z-10"
              />
            </span> with skills that matter
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 mb-12 max-w-xl leading-relaxed text-balance"
          >
            At Buland Academy, we believe that every student has the potential to achieve greatness. Our mission is to empower learners with cutting-edge technological and entrepreneurship skills.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 mb-16"
          >
            <button className="bg-brand-primary text-white px-12 py-5 rounded-full font-bold text-lg shadow-[0_20px_40px_rgba(122,106,216,0.25)] hover:shadow-[0_25px_50px_rgba(122,106,216,0.35)] hover:-translate-y-1 transition-all">
              Explore Programs
            </button>
            <button className="glass-premium px-12 py-5 rounded-full font-bold text-lg text-slate-800 hover:bg-white transition-all">
              How It Works
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative hidden lg:block"
        >
          {/* Main Floating Card */}
          <div className="glass-soft p-2 grid grid-cols-2 gap-2 rotate-3 hover:rotate-0 transition-transform duration-700">
             <div className="aspect-square glass-premium overflow-hidden relative group">
                <div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-brand-primary/0 transition-colors" />
                <div className="absolute bottom-4 left-4 text-brand-primary font-bold">Web Dev</div>
             </div>
             <div className="aspect-square glass-premium overflow-hidden relative group translate-y-8">
                <div className="absolute inset-0 bg-brand-soft/30 group-hover:bg-brand-soft/0 transition-colors" />
                <div className="absolute bottom-4 left-4 text-brand-primary font-bold">Marketing</div>
             </div>
             <div className="aspect-square glass-premium overflow-hidden relative group -translate-y-8">
                <div className="absolute inset-0 bg-brand-secondary/20 group-hover:bg-brand-secondary/0 transition-colors" />
                <div className="absolute bottom-4 left-4 text-brand-primary font-bold">Freelancing</div>
             </div>
             <div className="aspect-square glass-premium overflow-hidden relative group">
                <div className="absolute inset-0 bg-slate-800/5 group-hover:bg-slate-800/0 transition-colors" />
                <div className="absolute bottom-4 left-4 text-brand-primary font-bold">Success</div>
             </div>
          </div>
          
          {/* Floating Accents */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 glass-premium p-6 shadow-2xl z-20"
          >
            <div className="text-3xl font-bold text-brand-primary">500+</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Students Graduated</div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-12 -left-12 glass-premium p-6 shadow-2xl z-20"
          >
            <div className="text-sm font-bold text-slate-800 italic">"Grounded Practices"</div>
            <div className="w-12 h-1 bg-brand-soft mt-2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
