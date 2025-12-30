import React, { useState } from 'react';

const CarDetailsPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const carData = [
    {
      id: 1,
      name: "BMW M4 G82",
      description: "The BMW M4 represents bold performance and luxury, defined by its aggressive design and motorsport-inspired engineering.",
      video: "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/BMW_M4_G82_drfgfk.mp4",
      features: ["0-100 km/h in 3.8s", "625 HP", "8-Speed Automatic", "All-Wheel Drive"]
    },
    {
      id: 2,
      name: "BMW M440i xDrive",
      description: "Experience the perfect balance of performance and elegance with the iconic M440i.",
      video: "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/hero1_rlztx5.mp4",
      features: ["0-100 km/h in 4.3s", "382 HP", "8-Speed Automatic", "Intelligent All-Wheel Drive"]
    },
    {
      id: 3,
      name: "BMW M340i",
      description: "B58 turbocharged inline-6 engine (around 374 hp/500 Nm), standard xDrive AWD, an 8-speed Steptronic transmission, and M Sport suspension, delivering 0-100 km/h in about 4.4 seconds",
      video: "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/bmw_m340i_lsh514.mp4",
      features: ["Advanced Technology", "Luxury Interior", "Premium Sound System", "Adaptive Suspension"]
    },
    {
      id: 4,
      name: "BMW M4 GT3",
      description: "~1290-1339kg weight, ~5m length, ~2m width, adjustable suspension, large brakes, and a focus on reliability with extended service intervals for its engine and components. Achieved more than 70 victories in total across various international racing series since its debut in 2022.",
      video: "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/BMW_M4_GT3_bnmx21.mp4",
      features: ["Motorsport Heritage", "Carbon Fiber Details", "Sport Exhaust", "M-Sport Handling"]
    }
  ];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? carData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === carData.length - 1 ? 0 : prev + 1));
  };

  const currentCar = carData[currentIndex];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Video Background with Smooth Transition */}
      <div className="absolute inset-0 w-full h-full">
        <video
          key={currentCar.id}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-opacity duration-1000"
        >
          <source src={currentCar.video || "https://res.cloudinary.com/daygameaw/video/upload/q_auto/f_auto/placeholder.mp4"} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content Container */}
      <div className="relative z-20 w-full min-h-screen flex flex-col md:flex-row items-center">
        
        {/* Left Arrow - Mobile/Desktop */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-3 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30 group transition-all duration-300"
          aria-label="Previous car"
        >
          <div className="relative flex items-center justify-center">
            <div className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl hover:scale-110 transition-transform duration-300 cursor-pointer font-bold">
              ‹
            </div>
            <div className="hidden md:block absolute bottom-full mb-2 md:mb-3 bg-white text-black px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Previous
            </div>
          </div>
        </button>

        {/* Text Content and Features */}
        <div className="w-full px-4 sm:px-6 md:px-8 md:ml-16 lg:ml-24 md:w-1/2 lg:w-2/5 py-8 sm:py-12 md:py-16 pr-12 sm:pr-14 md:pr-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 md:mb-5 leading-tight">
            {currentCar.name}
          </h2>
          
          {/* Features Section */}
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4 md:mb-5">Key Features</h3>
          <ul className="mb-6 sm:mb-8 md:mb-10 space-y-1.5 sm:space-y-2">
            {currentCar.features.map((feature, index) => (
              <li key={index} className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-100 flex items-center">
                <span className="inline-block w-1.5 h-1.5 bg-white rounded-full mr-2 sm:mr-3"></span>
                {feature}
              </li>
            ))}
          </ul>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-6 sm:mb-8 md:mb-10 max-w-lg leading-relaxed">
            {currentCar.description}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 md:gap-4">
            <button className="bg-white text-black px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 text-xs sm:text-sm md:text-base">
              View Details
            </button>
            <button className="border-2 border-white text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 font-bold uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black text-xs sm:text-sm md:text-base">
              Schedule Test Drive
            </button>
          </div>
        </div>

        {/* Right Arrow - Mobile/Desktop */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-3 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 group transition-all duration-300"
          aria-label="Next car"
        >
          <div className="relative flex items-center justify-center">
            <div className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl hover:scale-110 transition-transform duration-300 cursor-pointer font-bold">
              ›
            </div>
            <div className="hidden md:block absolute bottom-full mb-2 md:mb-3 bg-white text-black px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Next
            </div>
          </div>
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex gap-2 sm:gap-3 px-4">
        {carData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 sm:h-2.5 md:h-3 rounded-full transition-all duration-500 ${
              index === currentIndex ? 'w-6 sm:w-7 md:w-8 bg-white' : 'w-2 sm:w-2.5 md:w-3 bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to car ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CarDetailsPage;