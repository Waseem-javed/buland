'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const services = [
  {
    title: "Full Stack Web Development",
    desc: "Master the complete web ecosystem from database to deployment. Our curriculum is built around modern industry standards.",
    icon: "💻",
    modules: [
      { name: "Frontend Mastery", details: ["React & Next.js 14", "Tailwind CSS & Framer Motion", "State Management (Redux/Zustand)"] },
      { name: "Backend Infrastructure", details: ["Node.js & Express", "MongoDB & PostgreSQL", "REST & GraphQL APIs"] },
      { name: "Professional DevOps", details: ["CI/CD Pipelines", "Docker & Kubernetes Basics", "Cloud Hosting (AWS/Vercel)"] }
    ],
    outcomes: "Build highly scalable web applications and land roles as a Junior or Senior Full Stack Developer."
  },
  {
    title: "Cybersecurity & Pentesting",
    desc: "Protect the digital frontier. Learn both defensive and offensive security strategies in a controlled, ethical environment.",
    icon: "🛡️",
    modules: [
      { name: "Network Security", details: ["TCP/IP Fundamentals", "Firewall Configuration", "Packet Analysis (Wireshark)"] },
      { name: "Ethical Hacking", details: ["Penetration Testing", "Vulnerability Assessment", "Metasploit Mastery"] },
      { name: "Governance & Compliance", details: ["ISO 27001", "GDPR Fundamentals", "Security Auditing"] }
    ],
    outcomes: "Become a Security Analyst, Pentester, or Consultant for top-tier security firms."
  },
  {
    title: "Growth Marketing & SEO",
    desc: "Learn to grow brands at scale. We combine data-driven strategies with creative execution to drive real business results.",
    icon: "📈",
    modules: [
      { name: "Search Engine Optimization", details: ["Technical SEO", "On-page & Off-page", "Content Strategy"] },
      { name: "Paid Acquisition", details: ["Meta & Google Ads", "Conversion Rate Optimization", "Remarketing Funnels"] },
      { name: "Analytics & Data", details: ["Google Analytics 4", "Data Layer Mastery", "Performance Reporting"] }
    ],
    outcomes: "Scale startups and boost brand visibility as a Growth Lead or Performance Marketer."
  },
  {
    title: "Mobile App Mastery",
    desc: "Create seamless mobile experiences for both iOS and Android using cross-platform technologies.",
    icon: "📱",
    modules: [
      { name: "Cross-Platform UI", details: ["Flutter & Dart", "React Native", "Native Performance Tips"] },
      { name: "App Store Deployment", details: ["TestFlight & Play Store", "ASO (App Store Optimization)", "Monetization Models"] },
      { name: "Mobile Backend", details: ["Firebase Integration", "Push Notifications", "Offline Data Sync"] }
    ],
    outcomes: "Launch your own apps or work as a Mobile Lead in product-driven companies."
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-cream-gradient min-h-screen pt-32 pb-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6">
        <header className="text-center mb-32">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-block px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-xs font-bold uppercase tracking-widest mb-8"
          >
            Empowerment through Education
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-poppins font-extrabold mb-8 text-slate-800 tracking-tight"
          >
            Our <span className="text-brand-primary italic underline decoration-brand-soft underline-offset-8">Service</span> Pillars
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed text-balance"
          >
            We provide deep-dive technical training and career development designed to turn students into industry leaders.
          </motion.p>
        </header>

        <div className="space-y-40">
          {services.map((service, i) => (
            <motion.section
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-start`}
            >
              <div className="lg:w-1/2 space-y-10 order-2 lg:order-1">
                <div className="text-7xl mb-8 p-10 glass-soft border-brand-primary/10 bg-white/50 rounded-[3rem] shadow-2xl inline-block -rotate-3 hover:rotate-0 transition-transform duration-500">
                  {service.icon}
                </div>
                <h2 className="text-4xl md:text-5xl font-poppins font-extrabold text-slate-800">{service.title}</h2>
                <p className="text-xl text-slate-500 leading-relaxed text-balance">{service.desc}</p>
                
                <div className="space-y-8">
                   {service.modules.map((m, j) => (
                      <div key={j} className="glass-premium p-8 hover:bg-white transition-all group">
                         <h4 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-brand-soft flex items-center justify-center text-xs text-brand-primary font-bold">{j+1}</span>
                            {m.name}
                         </h4>
                         <div className="flex flex-wrap gap-2 pl-11">
                            {m.details.map((detail, k) => (
                               <span key={k} className="text-xs font-bold text-brand-primary/60 bg-brand-primary/5 px-4 py-1.5 rounded-full border border-brand-primary/5">
                                  {detail}
                               </span>
                            ))}
                         </div>
                      </div>
                   ))}
                </div>
                
                <div className="p-8 glass-premium bg-slate-800 text-white !mt-16">
                   <h4 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-60">Career Outcomes</h4>
                   <p className="text-lg italic font-medium">"{service.outcomes}"</p>
                </div>
              </div>

              <div className="lg:w-1/2 relative order-1 lg:order-2">
                 <div className="aspect-[4/3] glass-soft bg-brand-soft/20 rounded-[4rem] overflow-hidden flex items-center justify-center -rotate-3 hover:rotate-0 transition-all duration-700 shadow-2xl border-brand-primary/10">
                    <span className="text-9xl opacity-20">{service.icon}</span>
                 </div>
                 <div className="absolute -bottom-8 -left-8 glass-premium p-8 shadow-2xl z-20 hidden md:block">
                    <div className="text-sm font-bold text-brand-primary uppercase tracking-widest">Industry Standard</div>
                    <div className="text-xs font-medium text-slate-400 mt-2">100% Practical Cases</div>
                 </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
