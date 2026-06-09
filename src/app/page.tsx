import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Specialties from '@/components/Specialties';
import About from '@/components/About';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import Order from '@/components/Order';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Menu />
      <Specialties />
      <About />
      <WhyUs />
      <Testimonials />
      <Order />
      <Contact />
      <Footer />
    </main>
  );
}
