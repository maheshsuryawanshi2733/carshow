import React, { useState } from 'react'

const About = () => {
  const [selectedVideo, setSelectedVideo] = useState(null)

  const videos = {
    history: "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/Evolution_of_BMW_M3_From_E30_to_G80_1986-2025__720p_mnfwg6.mp4",
    innovation: "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/BMW_UK_The_BMW_8_Series_Technology_and_Innovation._1080p_a1r7il.mp4"
  }

  const closeVideo = () => {
    setSelectedVideo(null)
  }

  return (
    <div 
      className='relative w-full min-h-screen bg-cover bg-center flex flex-col items-center justify-center py-8 sm:py-10 md:py-12 lg:py-16 px-3 sm:px-4 md:px-6 lg:px-8'
      style={{ backgroundImage: 'url(/images/about%20bg.jpg)' }}
    >
      <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6 sm:mb-8 md:mb-10 text-center'>ABOUT BMW</h1>
      
      {/* Description Text with Fade Effect */}
      <div className='w-full max-w-5xl mb-8 sm:mb-10 md:mb-12 lg:mb-16 px-2 sm:px-4'>
        <p className='text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 text-center leading-relaxed backdrop-blur-md'
           style={{
             background: 'linear-gradient(to right, transparent, rgba(55, 65, 81, 0.4) 10%, rgba(55, 65, 81, 0.4) 90%, transparent)',
             padding: '16px sm:padding-20px md:padding-28px'
           }}>
          BMW stands as a beacon of automotive excellence, merging cutting-edge technology with timeless design and uncompromising performance to create vehicles that transcend ordinary transportation.
        </p>
      </div>

      {/* Two Column Cards Section */}
      <div className='w-full px-2 sm:px-4 md:px-8 lg:px-16 mb-8 max-w-6xl'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8'>
          {/* Our History Card */}
          <div className='relative group overflow-hidden rounded-lg hover:scale-105 transition-transform duration-300'>
            <div className='relative h-56 sm:h-60 md:h-72 lg:h-80 bg-cover bg-center border border-blue-400/50 hover:border-blue-300 transition-all duration-300'
                 style={{ backgroundImage: 'url(/images/1916.jpg)' }}>
              {/* Content */}
              <div className='relative h-full flex flex-col justify-between p-4 sm:p-5 md:p-6 lg:p-8 z-10'>
                <h3 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase'>Our History</h3>
                <div>
                  <p className='text-gray-100 text-xs sm:text-sm md:text-base lg:text-lg mb-3 sm:mb-4'>
                    Since 1916, BMW has been a pioneer in automotive engineering.
                  </p>
                  <button 
                    onClick={() => setSelectedVideo('history')}
                    className='text-xs sm:text-sm px-4 sm:px-5 md:px-6 py-2 border-0 shadow-md bg-blue-500 text-white rounded active:translate-y-1 transition-all duration-300 font-bold uppercase tracking-wider hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400'>
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Innovation & Technology Card */}
          <div className='relative group overflow-hidden rounded-lg hover:scale-105 transition-transform duration-300'>
            <div className='relative h-56 sm:h-60 md:h-72 lg:h-80 bg-cover bg-center border border-blue-400/50 hover:border-blue-300 transition-all duration-300'
                 style={{ backgroundImage: 'url(/images/inside.jpg)' }}>
              {/* Content */}
              <div className='relative h-full flex flex-col justify-between p-4 sm:p-5 md:p-6 lg:p-8 z-10'>
                <h3 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase'>Innovation & Technology</h3>
                <div>
                  <p className='text-gray-100 text-xs sm:text-sm md:text-base lg:text-lg mb-3 sm:mb-4'>
                    Leading the future with cutting-edge technology and design.
                  </p>
                  <button 
                    onClick={() => setSelectedVideo('innovation')}
                    className='text-xs sm:text-sm px-4 sm:px-5 md:px-6 py-2 border-0 shadow-md bg-blue-500 text-white rounded active:translate-y-1 transition-all duration-300 font-bold uppercase tracking-wider hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400'>
                    Explore
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div 
          className='fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-2 sm:p-3 md:p-4 backdrop-blur-sm animate-fade-in'
          onClick={closeVideo}
        >
          <div 
            className='relative w-full h-full max-w-full max-h-[80vh] bg-black rounded-lg overflow-hidden animate-pop-out'
            onClick={(e) => e.stopPropagation()}
          >
            <video
              autoPlay
              controls
              className='w-full h-full object-contain'
            >
              <source 
                src={selectedVideo === 'history' ? videos.history : videos.innovation}
                type='video/mp4'
              />
              Your browser does not support the video tag.
            </video>
            
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className='absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center text-2xl sm:text-3xl font-bold transition-all duration-300 hover:scale-110 z-10'
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default About