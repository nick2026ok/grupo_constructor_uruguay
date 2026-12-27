import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Reviews from './components/Reviews';
import ContactCTA from './components/ContactCTA';
import Careers from './components/Careers';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Portfolio />
        <Reviews />
        <ContactCTA />
        <Careers />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
