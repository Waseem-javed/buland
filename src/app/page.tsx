import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CourseGrid from '@/components/CourseGrid';
import Statistics from '@/components/Statistics';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-cream-gradient relative">
      <Navbar />
      <Hero />
      <CourseGrid />
      <Statistics />
      <Features />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
