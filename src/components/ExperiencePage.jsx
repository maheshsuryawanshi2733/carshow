import React from 'react'

const ExperiencePage = () => {
  return (
    <div className='relative w-full min-h-screen bg-black flex flex-col md:flex-row items-center justify-center overflow-hidden'>
      {/* Background with gradient overlay */}
      <div className='absolute inset-0 z-0'>
        <div 
          className='absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10'
          style={{
            backgroundImage: 'url(/images/bmw-sunset.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
            opacity: 0.6
          }}
        />
      </div>

      {/* Left Content Section */}
      <div className='relative z-20 w-full md:w-1/2 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-20 lg:py-24'>
        <div className='max-w-2xl'>
          {/* Main Heading */}
          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-5 md:mb-6 leading-tight uppercase tracking-wider'>
            Experience<br />BMW
          </h1>

          {/* Subheading */}
          <h2 className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white mb-6 sm:mb-8 md:mb-10 italic font-light'>
            The Ultimate Driving Experience Awaits
          </h2>

          {/* Description */}
          <p className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-200 mb-8 sm:mb-10 md:mb-12 lg:mb-16 leading-relaxed max-w-xl'>
            Feel the thrill of driving a BMW. Connect with us and take the next step in experiencing the ultimate in performance luxury.
          </p>

          {/* Call to Action Buttons */}
          <div className='flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 md:gap-5'>
            <button className='bg-blue-500 hover:bg-blue-600 hover:text-black text-white px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 rounded text-xs sm:text-sm md:text-base lg:text-lg w-full sm:w-auto text-center'>
              Visit your nearest showroom
            </button>
          </div>
        </div>
      </div>

      
    </div>
  )
}

export default ExperiencePage
