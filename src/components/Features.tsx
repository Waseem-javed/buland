'use client';

import { motion } from 'framer-motion';

const features = [
  { 
    title: 'Hands-On Projects', 
    desc: 'Engage in real-world projects that build practical experience and abilities. Beyond theory, we focus on actual execution.', 
    icon: '🚀',
    details: ['Live coding', 'Production deployments', 'Portfolio building']
  },
  { 
    title: 'Expert Mentors', 
    desc: 'Learn from industry professionals and successful entrepreneurs who provide guidance and inspiration every step of the way.', 
    icon: '👨‍🏫',
    details: ['1-on-1 guidance', 'Career roadmap', 'Direct feedback']
  },
  { 
    title: 'Flexible Learning Paths', 
    desc: 'Choose from online and in-person courses that fit your schedule and learning style. Learn at your own pace.', 
    icon: '🛤️',
    details: ['Self-paced', 'Weekend batches', 'Workshop model']
  },
  { 
    title: 'Future-Proof Your Career', 
    desc: 'Technology is transforming every industry. Whether you dream of being a developer or entrepreneur, tech skills set you apart.', 
    icon: '🛡️',
    details: ['Market trends', 'Career shift aid', 'Modern toolkit']
  }
];

export default function Features() {
  return (
    <section id="why-us" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center mb-24">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6"
        >
          Why Buland Academy?
        </motion.div>
        <h2 className="text-4xl md:text-6xl font-poppins font-extrabold mb-6 text-slate-800 tracking-tight">
          What Makes Us <span className="text-brand-primary italic">Different?</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl leading-relaxed text-balance">
          We don't just teach tools; we build careers. Our methodology is rooted in practical excellence and industry alignment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass-premium p-10 lg:p-14 flex flex-col md:flex-row gap-8 items-start hover:border-brand-primary/20 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-soft/10 rounded-full translate-x-20 -translate-y-20 group-hover:scale-150 transition-transform duration-700" />
            
            <div className="text-5xl p-8 glass-soft border-brand-primary/10 bg-white/50 rounded-full group-hover:rotate-12 transition-all duration-500 shadow-xl shrink-0">
              {f.icon === 'Track' ? '🛤️' : f.icon}
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-poppins font-extrabold text-slate-800 mb-4 group-hover:text-brand-primary transition-colors">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8 text-lg">{f.desc}</p>
              
              <div className="flex flex-wrap gap-2">
                {f.details.map((detail, j) => (
                  <span key={j} className="text-[10px] font-bold text-slate-400 border border-slate-100 px-3 py-1 rounded-full uppercase tracking-widest group-hover:border-brand-soft group-hover:text-brand-primary transition-colors">
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
