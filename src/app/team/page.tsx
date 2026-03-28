'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const team = [
  {
    name: "Salman Shahid",
    role: "Founder & Lead Mentor",
    bio: "Salman is dedicated to bridging the gap between local education and international job markets. With over 10 years of experience in engineering and product design, he leads the academy's vision of 'Ground Practices'.",
    expertise: ["Product Strategy", "Full Stack Dev", "Career Coaching"],
    icon: "👨‍💻",
    social: ["LinkedIn", "Twitter"]
  },
  {
    name: "Amna Khan",
    role: "Operations Manager",
    bio: "The backbone of Buland Academy's operations. Amna ensures which every student gets a personalized learning experience and that our curriculum stays updated with market trends.",
    expertise: ["EdTech Ops", "Student Success", "Project Mgmt"],
    icon: "👩‍💼",
    social: ["LinkedIn"]
  },
  {
    name: "Zaid Ahmed",
    role: "Lead Cybersecurity Instructor",
    bio: "Zaid is a certified ethical hacker with a passion for teaching defensive security. He has worked with multiple financial institutions to secure their digital assets.",
    expertise: ["Pentesting", "Network Security", "Ethical Hacking"],
    icon: "🛡️",
    social: ["LinkedIn", "GitHub"]
  },
  {
    name: "Fatima Noor",
    role: "Head of Marketing",
    bio: "Expert in growth marketing and performance ads. Fatima has scaled multiple startups to 7-figure revenues through data-driven campaigns.",
    expertise: ["SEO", "Performance Ads", "Branding"],
    icon: "📈",
    social: ["LinkedIn", "Instagram"]
  }
];

export default function TeamPage() {
  return (
    <main className="bg-cream-gradient min-h-screen pt-32 pb-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-32">
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="inline-block px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-8"
          >
            The Minds Behind Buland
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-poppins font-extrabold mb-8 text-slate-800 tracking-tight"
          >
            Meet the <span className="text-brand-primary italic">Architects</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed"
          >
            A diverse team of industry experts committed to your professional growth and success.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-soft p-12 flex flex-col items-start gap-10 hover:border-brand-primary/20 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-soft/5 rounded-full translate-x-32 -translate-y-32 group-hover:scale-110 transition-transform duration-700" />
              
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start w-full">
                <div className="text-7xl p-10 glass-premium border-brand-primary/10 bg-white shadow-2xl rounded-full shrink-0 group-hover:scale-110 transition-transform duration-500">
                  {member.icon}
                </div>
                <div className="text-center md:text-left">
                  <h2 className="text-4xl font-poppins font-extrabold text-slate-800 mb-2">{member.name}</h2>
                  <div className="text-brand-primary font-bold text-lg uppercase tracking-tight mb-6">{member.role}</div>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    {member.expertise.map((exp, j) => (
                      <span key={j} className="text-[10px] font-bold text-slate-400 border border-slate-100 px-3 py-1 rounded-full uppercase tracking-widest">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative z-10 w-full">
                <p className="text-xl text-slate-500 leading-relaxed mb-10 italic">
                  "{member.bio}"
                </p>
                
                <div className="flex gap-4 border-t border-slate-100 pt-8">
                   {member.social.map((s, j) => (
                      <button key={j} className="text-sm font-bold text-brand-primary/60 hover:text-brand-primary transition-colors uppercase tracking-widest">
                         {s}
                      </button>
                   ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-32 glass-premium p-16 text-center max-w-4xl mx-auto"
        >
           <h3 className="text-3xl font-bold text-slate-800 mb-6">Want to join our faculty?</h3>
           <p className="text-lg text-slate-500 mb-10">We are always looking for passionate industry leaders to join our mission of building a buland future.</p>
           <button className="bg-brand-primary text-white px-12 py-5 rounded-full font-bold shadow-xl hover:scale-105 transition-transform">
              Join as Mentor
           </button>
        </motion.div>
      </div>
      <Footer />
    </main>
  );
}
