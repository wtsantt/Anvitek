import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoreServices from './components/CoreServices';
import ValueAddedServices from './components/ValueAddedServices';
import PricingSystem from './components/PricingSystem';
import LogisticsPricing from './components/LogisticsPricing';
import WarehouseInfo from './components/WarehouseInfo';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar isScrolled={isScrolled} />
      <main>
        <Hero />
        <CoreServices />
        <ValueAddedServices />
        <PricingSystem />
        <LogisticsPricing />
        <WarehouseInfo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
