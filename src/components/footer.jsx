import React from 'react'
import gsap from 'gsap'

const Footer = () => {
  const handleExploreClick = () => {
    gsap.to(window, {
      scrollTo: { y: 0 },
      duration: 1.5,
      ease: "power2.inOut"
    })
  }

  return (
    <div className='relative w-full bg-cover bg-center py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8' style={{ backgroundImage: 'url(/images/about%20bg.jpg)' }}>
      {/* Overlay */}
      <div className='absolute inset-0 bg-black/50'></div>
      
      {/* Content */}
      <div className='relative z-10 flex flex-col items-center justify-center'>
        {/* Stay Connected Section */}
        <h3 className='text-white text-xs sm:text-sm md:text-base font-bold tracking-widest mb-3 sm:mb-4 md:mb-5 uppercase text-center'>
          Stay Connected With BMW
        </h3>
        
        {/* Social Media Icons */}
        <div className='flex gap-4 sm:gap-5 md:gap-6 mb-5 sm:mb-6 md:mb-8'>
          <a href='https://instagram.com' target='_blank' rel='noopener noreferrer' className='text-white hover:text-blue-400 transition-colors duration-300'>
            <svg className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M12 2.163c3.519 0 3.975.029 5.525.048 1.394.02 2.925.174 3.768 1.017.842.842.998 2.374 1.017 3.768.019 1.55.048 2.006.048 5.525 0 3.519-.029 3.975-.048 5.525-.02 1.394-.175 2.925-1.017 3.768-.842.842-2.373.998-3.768 1.017-1.55.019-2.006.048-5.525.048-3.519 0-3.975-.029-5.525-.048-1.394-.02-2.925-.175-3.768-1.017-.842-.842-.998-2.374-1.017-3.768-.019-1.55-.048-2.006-.048-5.525 0-3.519.029-3.975.048-5.525.02-1.394.175-2.925 1.017-3.768.842-.842 2.374-.998 3.768-1.017 1.55-.019 2.006-.048 5.525-.048m0-2.163c-3.585 0-4.04.015-5.6.046-1.91.035-3.625.265-4.876 1.516-1.251 1.251-1.481 2.966-1.516 4.876-.031 1.56-.046 2.015-.046 5.6 0 3.585.015 4.04.046 5.6.035 1.91.265 3.625 1.516 4.876 1.251 1.251 2.966 1.481 4.876 1.516 1.56.031 2.015.046 5.6.046 3.585 0 4.04-.015 5.6-.046 1.91-.035 3.625-.265 4.876-1.516 1.251-1.251 1.481-2.966 1.516-4.876.031-1.56.046-2.015.046-5.6 0-3.585-.015-4.04-.046-5.6-.035-1.91-.265-3.625-1.516-4.876-1.251-1.251-2.966-1.481-4.876-1.516-1.56-.031-2.015-.046-5.6-.046z'></path>
              <circle cx='12' cy='12' r='3.6'></circle>
            </svg>
          </a>
          <a href='https://youtube.com' target='_blank' rel='noopener noreferrer' className='text-white hover:text-blue-400 transition-colors duration-300'>
            <svg className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'></path>
            </svg>
          </a>
          <a href='https://twitter.com' target='_blank' rel='noopener noreferrer' className='text-white hover:text-blue-400 transition-colors duration-300'>
            <svg className='w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M23.953 4.57a10 10 0 002.856-3.933 10 10 0 01-2.856.974 5 5 0 00-8.66 4.53 14.91 14.91 0 01-10.87-5.49 5 5 0 001.55 6.68 5 5 0 01-2.27-.616v.06a5 5 0 004.009 4.905 5 5 0 01-2.26.086 5 5 0 004.666 3.472 10 10 0 01-6.177 2.146 14.91 14.91 0 008.072 2.36'></path>
            </svg>
          </a>
        </div>

        {/* Description */}
        <p className='text-gray-300 text-xs sm:text-sm md:text-base mb-5 sm:mb-6 md:mb-8 font-semibold text-center'>
          Global Presence • German Engineering
        </p>

        {/* BMW Logo */}
        <div className='mb-4 sm:mb-5 md:mb-6'>
          <img src='/images/bmw logo.png' alt='BMW Logo' className='w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain' />
        </div>

        {/* Tagline */}
        <p className='text-white text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-6 sm:mb-8 md:mb-10 italic text-center'>
          The Ultimate Driving Machine™
        </p>

        {/* Explore Button */}
        <button 
          onClick={handleExploreClick}
          className='bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 rounded text-xs sm:text-sm md:text-base'>
          Explore Cars Again
        </button>
      </div>
    </div>
  )
}

export default Footer