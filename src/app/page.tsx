import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CourseGrid from '@/components/CourseGrid';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-cosmic">
      <Navbar />
      <Hero />
      <CourseGrid />
      <Features />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
