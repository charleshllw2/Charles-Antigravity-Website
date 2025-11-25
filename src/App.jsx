import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import MockupGallery from './components/MockupGallery';
import Experience from './components/Experience';
import SEOSection from './components/SEOSection';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark text-white selection:bg-primary/30 selection:text-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <MockupGallery />
      <Experience />
      <SEOSection />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
