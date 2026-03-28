'use client';

import { motion } from 'framer-motion';

const plans = [
  {
    name: "Individual Course",
    price: "49",
    period: "/month",
    features: ["Full access to 1 course", "Direct mentor support", "Certificate of completion", "Lifetime access to materials"],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Pro Access",
    price: "199",
    period: "/year",
    features: ["Access all 10+ courses", "1-on-1 weekly mentorship", "Career placement aid", "Priority event access"],
    cta: "Become a Pro",
    popular: true
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col items-center text-center mb-24">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          Investment in Future
        </motion.div>
        <h2 className="text-4xl md:text-6xl font-poppins font-extrabold mb-6 text-slate-800 tracking-tight">
          Affordable <span className="text-brand-primary italic">Learning Plans</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
          Zero compromises on quality. Choose a plan that fits your career goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`glass-premium p-12 md:p-16 flex flex-col items-center text-center relative overflow-hidden group hover:border-brand-primary/20 transition-all duration-500 ${plan.popular ? 'border-brand-primary/30 shadow-2xl scale-105 z-10' : ''}`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-brand-primary text-white px-6 py-2 rounded-bl-3xl text-[10px] font-bold uppercase tracking-widest">
                Best Value
              </div>
            )}
            
            <h3 className="text-2xl font-poppins font-extrabold text-slate-800 mb-8">{plan.name}</h3>
            
            <div className="flex items-baseline gap-1 mb-10">
               <span className="text-sm font-bold text-slate-400">$</span>
               <span className="text-7xl font-poppins font-extrabold text-brand-primary tracking-tighter">{plan.price}</span>
               <span className="text-lg font-bold text-slate-400">{plan.period}</span>
            </div>
            
            <ul className="space-y-5 mb-12 w-full">
              {plan.features.map((feat, j) => (
                <li key={j} className="text-slate-500 font-medium flex items-center justify-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-brand-soft flex items-center justify-center text-[10px] text-brand-primary font-bold group-hover/item:scale-125 transition-transform">✓</span>
                  {feat}
                </li>
              ))}
            </ul>
            
            <button className={`w-full py-5 rounded-2xl font-extrabold text-lg transition-all ${plan.popular ? 'bg-brand-primary text-white shadow-xl hover:shadow-brand-primary/40 hover:-translate-y-1' : 'bg-slate-800 text-white hover:bg-brand-primary shadow-lg hover:-translate-y-1'}`}>
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
