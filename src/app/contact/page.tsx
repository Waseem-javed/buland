'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const faqs = [
  {
    q: "Do I need any prior coding experience to join?",
    a: "Not necessarily. Our 'Beginner to Pro' tracks are designed for individuals with zero background. However, for intermediate tracks like Cybersecurity, basic networking knowledge is recommended."
  },
  {
    q: "Is the training completely online or in-person?",
    a: "We currently offer hybrid models. Most of our technical sessions are conducted live online, while workshops and career seminars are held in-person at our Islamabad campus."
  },
  {
    q: "Will I receive a certificate upon completion?",
    a: "Yes! Every student who successfully completes their final project and assessment receives a professional certification from Buland Academy, recognized by our industry partners."
  },
  {
    q: "Can I pay the course fee in installments?",
    a: "Yes, we offer flexible payment plans for most of our 8-week and 12-week programs to ensure financial accessibility for all students."
  }
];

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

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
            Always Here to Help
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-poppins font-extrabold mb-8 text-slate-800 tracking-tight"
          >
            Start a <span className="text-brand-primary italic">Conversation</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed text-balance"
          >
            Have questions about our programs, fees, or session timings? Reach out and we'll get back to you within 24 hours.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-40">
           {/* Contact Info & Details */}
           <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="space-y-16"
           >
              <div>
                 <h2 className="text-4xl font-poppins font-extrabold text-slate-800 mb-10 underline decoration-brand-soft underline-offset-8">Reach Us Directly</h2>
                 <div className="space-y-10">
                    <div className="flex items-center gap-6 group">
                       <div className="w-16 h-16 glass-premium bg-brand-primary/5 border-brand-primary/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">✉️</div>
                       <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</p>
                          <p className="text-2xl font-bold text-slate-800 group-hover:text-brand-primary transition-colors">support@buland.pk</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-6 group">
                       <div className="w-16 h-16 glass-premium bg-brand-primary/5 border-brand-primary/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📍</div>
                       <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Visit Us</p>
                          <p className="text-2xl font-bold text-slate-800 group-hover:text-brand-primary transition-colors">Sector I-8, Islamabad</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-6 group">
                       <div className="w-16 h-16 glass-premium bg-brand-primary/5 border-brand-primary/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📞</div>
                       <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</p>
                          <p className="text-2xl font-bold text-slate-800 group-hover:text-brand-primary transition-colors">+92 (300) 1234567</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-12 glass-premium bg-brand-primary/5 border-brand-primary/10">
                 <h3 className="text-xl font-bold text-slate-800 mb-6">Connect with our Socials</h3>
                 <div className="flex gap-4">
                    {['FB', 'LI', 'IG', 'TW'].map((s, i) => (
                       <button key={i} className="w-14 h-14 glass-premium border-brand-primary/20 bg-white flex items-center justify-center font-extrabold text-brand-primary hover:bg-brand-primary hover:text-white transition-all">
                          {s}
                       </button>
                    ))}
                 </div>
              </div>
           </motion.div>

           {/* Contact Form */}
           <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="glass-premium p-12 md:p-16 relative overflow-hidden"
           >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-soft/10 rounded-full translate-x-32 -translate-y-32" />
              <form className="space-y-8 relative z-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                       <input type="text" className="w-full bg-white/50 border border-slate-200 focus:border-brand-primary rounded-2xl px-6 py-4 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                       <input type="email" className="w-full bg-white/50 border border-slate-200 focus:border-brand-primary rounded-2xl px-6 py-4 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Program</label>
                    <select className="w-full bg-white/50 border border-slate-200 focus:border-brand-primary rounded-2xl px-6 py-4 outline-none transition-all appearance-none">
                       <option>Web Development</option>
                       <option>Cybersecurity</option>
                       <option>Growth Marketing</option>
                       <option>Other</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Your Message</label>
                    <textarea rows={5} className="w-full bg-white/50 border border-slate-200 focus:border-brand-primary rounded-2xl px-6 py-4 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                 </div>
                 <button className="w-full bg-slate-800 text-white py-6 rounded-2xl font-extrabold text-xl shadow-2xl hover:bg-brand-primary hover:-translate-y-1 transition-all">
                    Send Inquiry
                 </button>
              </form>
           </motion.div>
        </div>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto">
           <div className="text-center mb-20">
              <h2 className="text-4xl font-poppins font-extrabold text-slate-800 mb-4 italic">Frequently Asked <span className="text-brand-primary">Questions</span></h2>
              <p className="text-slate-500 font-medium">Quick answers to common concerns of potential students.</p>
           </div>
           
           <div className="space-y-6">
              {faqs.map((faq, i) => (
                 <div key={i} className="glass-premium border-brand-primary/5 overflow-hidden">
                    <button 
                       onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                       className="w-full px-10 py-8 flex justify-between items-center text-left hover:bg-brand-primary/5 transition-all"
                    >
                       <span className="text-xl font-bold text-slate-800">{faq.q}</span>
                       <span className={`text-3xl text-brand-primary transition-transform duration-300 ${activeFaq === i ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    <AnimatePresence>
                       {activeFaq === i && (
                          <motion.div
                             initial={{ height: 0, opacity: 0 }}
                             animate={{ height: 'auto', opacity: 1 }}
                             exit={{ height: 0, opacity: 0 }}
                             className="overflow-hidden"
                          >
                             <div className="px-10 pb-8 text-lg text-slate-500 leading-relaxed border-t border-slate-100 italic">
                                "{faq.a}"
                             </div>
                          </motion.div>
                       )}
                    </AnimatePresence>
                 </div>
              ))}
           </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
