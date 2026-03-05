import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Occasions from './components/Occasions';
import Services from './components/Services';
import Tents from './components/Tents';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import CTA from './components/CTA';
import Footer from './components/Footer';
import BookingPopup from './components/BookingPopup';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleWhatsApp = () => {
    window.open('https://wa.me/917483344887', '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        onBookNowClick={() => setIsBookingOpen(true)}
        onWhatsAppClick={handleWhatsApp}
      />
      <Hero
        onBookNowClick={() => setIsBookingOpen(true)}
        onWhatsAppClick={handleWhatsApp}
      />
      <About />
      <Occasions />
      <Services />
      <Tents />
      <Gallery />
      <WhyChooseUs />
      <CTA onWhatsAppClick={handleWhatsApp} />
      <Footer />
      <BookingPopup
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
