import React, { useEffect } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import Menu from './components/Menu'

import Services from './components/Services'
import AppSection from './components/AppSection'

import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Faq from './components/Faq'
import Reservation from './components/Reservation'
import Testimonials from './components/Testimonials'
import './App.css'

// AOS CSS import
import 'aos/dist/aos.css'

function App() {
  useEffect(() => {
    // AOS initialization - Simple and effective
    const initAOS = async () => {
      const AOS = await import('aos');
      AOS.default.init({
        duration: 600,
        once: false, 
        offset: 50,
        easing: 'ease-in-out',
        delay: 0,
        mirror: true, 
      });
    };

    // Lenis smooth scroll - Optimized version
    const initLenis = async () => {
      const Lenis = await import('lenis');
      
      const lenis = new Lenis.default({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
        smoothTouch: true,
        touchMultiplier: 1.5,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    };

    // Initialize with delay to ensure proper loading
    setTimeout(() => {
      initAOS();
      initLenis();
    }, 100);

  }, []);

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-white dark:bg-gray-900">
      <Header />
      <main>
        <Home />
        <Menu />
        
        <Services />
        
        <AppSection />
        <Reservation />
        <Faq />
        <Testimonials />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App