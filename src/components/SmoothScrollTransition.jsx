import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Header from './Header';
import Hero from './Hero';
import CarDetailsPage from './CarDetailsPage';
import About from './About';
import ExperiencePage from './ExperiencePage';
import Footer from './footer';

const SmoothScrollTransition = () => {
  const firstPageRef = useRef(null);
  const secondPageRef = useRef(null);
  const thirdPageRef = useRef(null);
  const fourthPageRef = useRef(null);

  useEffect(() => {
    // No fade animations - keep pages visible
    gsap.set(secondPageRef.current, { opacity: 1, y: 0 });
    gsap.set(thirdPageRef.current, { opacity: 1, y: 0 });
    gsap.set(fourthPageRef.current, { opacity: 1, y: 0 });
    gsap.set(firstPageRef.current, { opacity: 1, y: 0 });

    const handleScroll = () => {
      // Scroll animations removed - pages stay visible without fading
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="relative bg-black">
      {/* First Page - Hero Section */}
      <div 
        ref={firstPageRef} 
        className="min-h-screen sticky top-0"
      >
        <Header />
        <Hero />
      </div>
      
      {/* Second Page - Car Details (takes up space but content is fixed) */}
      <div 
        ref={secondPageRef} 
        className="h-screen"
      >
        <CarDetailsPage />
      </div>

      {/* Third Page - About */}
      <div 
        ref={thirdPageRef} 
        className="min-h-screen sticky top-0"
      >
        <About />
      </div>

      {/* Fourth Page - Experience */}
      <div 
        ref={fourthPageRef} 
        className="h-screen"
      >
        <ExperiencePage />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SmoothScrollTransition;