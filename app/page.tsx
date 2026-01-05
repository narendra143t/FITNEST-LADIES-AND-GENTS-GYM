import Hero from './components/Hero';
import About from './components/About';
import Facilities from './components/Facilities';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <About />
      <Facilities />
      <WhyChooseUs />
      <Reviews />
      <Location />
      <Footer />
    </main>
  );
}
