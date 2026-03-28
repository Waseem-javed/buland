'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Ahmed Raza",
    role: "Full Stack Developer",
    text: "Buland Academy transformed my career. The mentors didn't just teach me code; they taught me how to think like an engineer. Within 4 months, I landed my first international client.",
    company: "Freelance / Upwork"
  },
  {
    name: "Sara Malik",
    role: "Digital Marketer",
    text: "The Growth Marketing program was exactly what I needed. The hands-on projects allowed me to practice strategies on real brands. Highly recommend for anyone serious about digital growth.",
    company: "Marketing Agency"
  },
  {
    name: "Umar Farooq",
    role: "Cybersecurity Analyst",
    text: "I was looking for a practical approach to ethical hacking, and I found it here. The labs are challenging and extremely relevant to current industry standards.",
    company: "Tech Solutions"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col items-center text-center mb-24">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          Student Success
        </motion.div>
        <h2 className="text-4xl md:text-6xl font-poppins font-extrabold mb-6 text-slate-800 tracking-tight">
          What Our <span className="text-brand-primary italic">Alumni Say</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl leading-relaxed italic">
          "You can search freely on Google using different keywords such as teaching skills, buland gallery, buland experts, etc. to see our impact."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass-premium p-10 flex flex-col justify-between hover:border-brand-primary/20 transition-all duration-500 group"
          >
            <div>
              <div className="text-brand-soft text-6xl mb-6 font-serif opacity-50">“</div>
              <p className="text-xl text-slate-600 leading-relaxed mb-10 italic">
                {t.text}
              </p>
            </div>
            
            <div className="flex items-center gap-4 border-t border-slate-100 pt-8">
              <div className="w-14 h-14 glass-soft bg-brand-primary/5 rounded-full flex items-center justify-center font-bold text-brand-primary text-xl">
                {t.name[0]}
              </div>
              <div>
                <strong className="block text-slate-800 font-poppins text-lg">{t.name}</strong>
                <span className="text-sm font-bold text-brand-primary/70 uppercase tracking-tighter">{t.role}</span>
                <span className="block text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{t.company}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
