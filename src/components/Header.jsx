import React, { useState } from 'react';

/**
 * Header Component
 * Features: Modern hamburger menu with circular reveal animation
 */

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Cars", href: "#" },
    { name: "About", href: "#" },
    { name: "Contact", href: "#" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap');
        
        .menu-circle {
          clip-path: circle(0% at right top);
          transition: clip-path 0.6s cubic-bezier(0.77, 0, 0.175, 1);
        }
        
        .menu-circle.open {
          clip-path: circle(150% at right top);
        }
        
        .menu-link {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.5s ease 0.2s;
        }
        
        .menu-circle.open .menu-link {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center w-full px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 bg-black/30 backdrop-blur-md border-b border-white/10">
        
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4"></div>

        {/* Hamburger Menu Icon */}
        <button 
          onClick={toggleMenu}
          className="flex flex-col space-y-1.5 cursor-pointer p-2 z-50 relative hover:opacity-70 transition-opacity duration-300"
          aria-label="Toggle menu"
        >
          {/* Top Line */}
          <span className={`h-0.5 w-6 sm:w-7 md:w-8 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          {/* Middle Line */}
          <span className={`h-0.5 w-6 sm:w-7 md:w-8 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          {/* Bottom Line */}
          <span className={`h-0.5 w-6 sm:w-7 md:w-8 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </header>

      {/* Circular Reveal Menu */}
      <div className={`menu-circle fixed top-0 right-0 w-screen h-screen bg-black z-40 flex items-center justify-center ${isMenuOpen ? 'open' : ''}`}>
        <nav className="flex flex-col items-center justify-center space-y-6 sm:space-y-8 md:space-y-10 px-4">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="menu-link text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white transition-all duration-300 hover:text-gray-300 relative group text-center"
              style={{ fontFamily: 'Playfair Display' }}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Header;