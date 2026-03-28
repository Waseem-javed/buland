"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const courses = [
  {
    slug: "web-development",
    title: "Web Development",
    duration: "12 Weeks",
    level: "Beginner to Pro",
    description: "Build robust web architectures with React, Next.js, and Node.js. Focus on industrial-scale applications.",
    icon: "💻",
  },
  {
    slug: "programming",
    title: "Programming",
    duration: "8 Weeks",
    level: "Fundamental",
    description: "Master logic and problem solving with Python and JavaScript. The foundation of modern technology.",
    icon: "📜",
  },
  {
    slug: "marketing-content",
    title: "Marketing / Content",
    duration: "6 Weeks",
    level: "Professional",
    description: "Learn high-impact content creation and digital marketing strategies to dominate the online market.",
    icon: "📝",
  },
  {
    slug: "entrepreneurship",
    title: "Entrepreneurship",
    duration: "4 Weeks",
    level: "Founder",
    description: "From idea to execution. Learn to launch and scale digital products with business-first thinking.",
    icon: "💼",
  },
  {
    slug: "app-development",
    title: "Apps Development",
    duration: "10 Weeks",
    level: "Cross-Platform",
    description: "Build native-feel mobile applications for iOS and Android using Flutter and React Native.",
    icon: "📱",
  },
  {
    slug: "datascience-ai",
    title: "Datascience / AI",
    duration: "12 Weeks",
    level: "Advanced",
    description: "Harness the power of data and artificial intelligence to build future-ready intelligent systems.",
    icon: "🤖",
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    duration: "10 Weeks",
    level: "Red & Blue Practical",
    description: "Learn offensive and defensive security in highly practical labs. Protect the digital frontier.",
    icon: "🛡️",
  }
];

export default function CourseGrid() {
  return (
    <section id="courses" className="py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="px-4 py-1.5 glass-premium bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6 inline-block"
          >
            Latest Courses
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-poppins font-extrabold text-slate-800 leading-tight"
          >
            Master the Skills <br /> <span className="text-brand-primary italic">Demand by Industry</span>
          </motion.h2>
        </div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-slate-500 max-w-md text-lg leading-relaxed"
        >
          Our latest programs are designed to turn you into a specialist in the most influential sectors of technology.
        </motion.p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass-premium p-10 flex flex-col h-full hover:border-brand-primary/20 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            
            <div className="text-5xl mb-8 p-6 glass-soft border-brand-primary/10 bg-white/50 rounded-3xl group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-xl w-fit">
              {course.icon}
            </div>
            
            <div className="flex gap-3 mb-4">
              <span className="px-3 py-1 bg-brand-soft text-[10px] font-bold text-brand-primary rounded-full uppercase tracking-tighter shadow-sm border border-brand-primary/5">{course.duration}</span>
              <span className="px-3 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded-full uppercase tracking-tighter shadow-sm">{course.level}</span>
            </div>
            
            <h3 className="text-2xl font-poppins font-extrabold mb-4 text-slate-800 group-hover:text-brand-primary transition-colors">
              {course.title}
            </h3>
            
            <p className="text-slate-500 leading-relaxed mb-10 flex-grow text-sm group-hover:text-slate-600 transition-colors">
              {course.description}
            </p>
            
            <Link href={`/courses/${course.slug}`} className="w-full">
              <button className="w-full py-4 rounded-2xl bg-slate-800 text-white font-bold group-hover:bg-brand-primary shadow-lg hover:shadow-brand-primary/30 transition-all flex items-center justify-center gap-2 group/btn">
                Learn More
                <motion.span 
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="group-hover/btn:translate-x-1 transition-transform"
                >
                  →
                </motion.span>
              </button>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
