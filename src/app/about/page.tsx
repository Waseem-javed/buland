'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const values = [
  { 
    title: "Grounded Practices", 
    desc: "We don't just teach high-level concepts. We focus on the practical, everyday skills that make a real difference in professional environments.",
    icon: "🌱"
  },
  { 
    title: "Student-Centric Growth", 
    desc: "Every student's journey is unique. We provide personalized mentorship to ensure that no one is left behind in the fast-paced tech world.",
    icon: "👥"
  },
  { 
    title: "Industry Alignment", 
    desc: "Our curriculum is constantly updated in collaboration with industry leaders to match exactly what modern companies are looking for.",
    icon: "⚙️"
  }
];

export default function AboutPage() {
  return (
    <main className="bg-cream-gradient min-h-screen pt-32 pb-24 noise-bg">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-32">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-block px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-8"
          >
            Our Story & Vision
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-poppins font-extrabold mb-8 text-slate-800 tracking-tight"
          >
            Building a <span className="text-brand-primary italic">Buland</span> Future
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed text-balance"
          >
            Founded on the principle of practical excellence, we are dedicated to transforming the educational landscape of Pakistan.
          </motion.p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
           <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-12"
           >
              <h2 className="text-4xl md:text-5xl font-poppins font-extrabold text-slate-800">Why We <span className="text-brand-primary italic">Started</span></h2>
              <div className="space-y-8 text-xl text-slate-600 leading-relaxed">
                 <p>
                    Buland Academy wasn't born in a boardroom; it was born out of a realization. A realization that while our youth is incredibly talented, there is a massive gap between what is taught in schools and what the global market actually needs.
                 </p>
                 <p>
                    We saw students with degrees but without a portfolio. We saw talent without a roadmap. <strong>Buland Academy</strong> set out to change that by focusing on <strong>hands-on projects</strong> and <strong>expert mentorship</strong>.
                 </p>
              </div>
              <div className="p-10 glass-premium bg-brand-primary/5 border-brand-primary/10">
                 <div className="text-3xl font-bold text-brand-primary mb-2 italic">"Lofty Goals, Grounded Practices"</div>
                 <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">- Our Founding Philosophy</div>
              </div>
           </motion.div>

           <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative"
           >
              <div className="aspect-square glass-soft bg-brand-soft/20 rounded-[5rem] overflow-hidden flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl border-brand-primary/10">
                 <span className="text-[12rem] opacity-20">🚀</span>
              </div>
              <div className="absolute -top-12 -right-12 glass-premium p-10 shadow-2xl z-20">
                 <div className="text-5xl font-extrabold text-brand-primary">2023</div>
                 <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Founded in Islamabad</div>
              </div>
           </motion.div>
        </section>

        <section className="mb-40">
           <div className="text-center mb-24">
              <h2 className="text-4xl md:text-6xl font-poppins font-extrabold text-slate-800 mb-6">Our Core <span className="text-brand-primary italic">Values</span></h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {values.map((v, i) => (
                 <motion.div
                    key={i}
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-premium p-12 hover:border-brand-primary/20 transition-all duration-500 group"
                 >
                    <div className="text-6xl mb-10 p-8 glass-soft border-brand-primary/10 bg-white/50 rounded-3xl group-hover:scale-110 transition-transform shadow-xl inline-block">
                       {v.icon}
                    </div>
                    <h3 className="text-2xl font-poppins font-extrabold text-slate-800 mb-6 group-hover:text-brand-primary transition-colors">{v.title}</h3>
                    <p className="text-lg text-slate-500 leading-relaxed italic">"{v.desc}"</p>
                 </motion.div>
              ))}
           </div>
        </section>

        <section className="glass-premium p-16 md:p-24 text-center relative overflow-hidden bg-slate-800 text-white">
           <div className="absolute top-0 left-0 w-full h-full bg-brand-primary/10 mix-blend-overlay opacity-30 pointer-events-none" />
           <h2 className="text-4xl md:text-7xl font-poppins font-extrabold mb-10 relative z-10">Ready to build your <span className="text-brand-secondary italic">Buland</span> journey?</h2>
           <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-16 leading-relaxed relative z-10">Join a community dedicated to growth, excellence, and practical mastery.</p>
           <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <button className="bg-brand-primary text-white px-12 py-5 rounded-full font-bold text-lg shadow-2xl hover:scale-105 transition-transform">
                 Join the Academy
              </button>
              <button className="glass-premium border-white/20 bg-white/10 px-12 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                 View Curriculum
              </button>
           </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
