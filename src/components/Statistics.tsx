'use client';

import { motion } from 'framer-motion';

const stats = [
  { label: "Happy Students", value: "500+", icon: "🎓" },
  { label: "Course Hours", value: "123+", icon: "⏳" },
  { label: "Visitors", value: "8511+", icon: "👥" },
  { label: "Years Experience", value: "10+", icon: "⭐" }
];

export default function Statistics() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass-premium p-10 text-center flex flex-col items-center group hover:bg-white transition-all duration-500"
          >
            <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-500">
              {stat.icon}
            </div>
            <div className="text-5xl font-poppins font-extrabold text-brand-primary mb-2">
              {stat.value}
            </div>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
