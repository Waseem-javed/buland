import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function CoursePage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  
  return (
    <main className="bg-cream-gradient relative min-h-screen pt-32 pb-24">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-poppins font-bold mb-8 capitalize text-slate-800">
          {slug.replace(/-/g, ' ')}
        </h1>
        <div className="glass p-12 border-brand-primary/10 bg-white/70">
          <p className="text-xl text-slate-700 leading-relaxed mb-8">
            Welcome to the intensive training program for <strong>{slug.replace(/-/g, ' ')}</strong>. 
            This course is designed to take you from foundational concepts to industry-level expertise with <strong>hands-on projects</strong> and <strong>expert mentors</strong>.
          </p>
          
          <h2 className="text-2xl font-bold mb-6 text-brand-primary">What you'll learn:</h2>
          <ul className="space-y-4 text-slate-600 mb-12">
            <li>✓ Comprehensive syllabus covering modern tools and techniques.</li>
            <li>✓ Hands-on projects based on real-world industry scenarios.</li>
            <li>✓ Personalized mentorship from experienced professionals.</li>
            <li>✓ Flexible learning paths tailored for teams and individuals.</li>
          </ul>
          
          <button className="bg-brand-primary text-white px-12 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">
            Enroll in this Course
          </button>
        </div>
      </div>
      <Footer />
    </main>
  );
}
