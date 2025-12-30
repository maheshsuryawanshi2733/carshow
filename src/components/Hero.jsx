import React from 'react'

const Hero = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-black font-sans">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      >
        <source src="https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/hero_idflha.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Top-Left Branding Corner */}
      <div 
        className="absolute top-0 left-0 z-50 bg-white px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-3 md:py-4 lg:py-5"
        style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
          <img src="images/bmw logo.png" alt="bmw" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black italic tracking-tighter text-black" style={{ fontFamily: 'Playfair Display' }}>
            BMW
          </h1>
        </div>
      </div>

      {/* Central Hero Text */}
      <div className="relative z-20 flex w-full min-h-screen items-center justify-center px-4 sm:px-6 md:px-8">
        <div className="flex flex-col items-center justify-center gap-4 sm:gap-6">
          
        </div>
      </div>

      {/* Top-Left "Beyond" Text */}
      <div className="absolute top-20 sm:top-24 md:top-32 left-2 sm:left-4 md:left-6 lg:left-0 z-30">
        <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-black italic leading-none text-white uppercase opacity-90 mix-blend-overlay" style={{ fontFamily: 'Playfair Display' }}>
          Beyond
        </h2>
      </div>

      {/* Bottom-Right "Speed" Text */}
      <div className="absolute bottom-20 sm:bottom-24 md:bottom-32 right-2 sm:right-4 md:right-6 lg:right-8 z-30">
        <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-black italic leading-none text-white uppercase opacity-90 mix-blend-overlay text-right" style={{ fontFamily: 'Playfair Display' }}>
          Speed
        </h2>
      </div>

      {/* Bottom-Left Content */}
      <div className="absolute bottom-0 left-0 z-50 p-3 sm:p-4 md:p-6 lg:p-8 xl:p-12 w-full sm:w-11/12 md:max-w-lg lg:max-w-2xl">
        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 mb-4 sm:mb-6 leading-relaxed">
          Experience the Ultimate Driving Machine with precision engineering and modern design
        </p>
      </div>

      {/* Bottom-Right Action Corner */}
      <div className="absolute bottom-0 right-0 z-50 p-2 sm:p-3 md:p-4 lg:p-5">
        <button 
          className="flex items-center justify-center space-x-1.5 sm:space-x-2 md:space-x-3 bg-white px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 text-black font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg uppercase tracking-widest text-[9px] sm:text-xs md:text-sm"
          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
        >
          <span className="text-sm sm:text-base md:text-lg">→</span>
          <span className="hidden sm:inline">Explore Now</span>
          <span className="sm:hidden">Explore</span>
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 text-white text-[7px] sm:text-[8px] md:text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] opacity-60">
        Scroll to Explore
      </div>
    </div>
  )
}

export default Hero