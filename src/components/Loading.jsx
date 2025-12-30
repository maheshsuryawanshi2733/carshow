import React, { useEffect } from "react";
import gsap from "gsap";

const Loading = ({ onLoadingComplete }) => {
  useEffect(() => {
    // Animate the loader out after 2 seconds
    const timer = setTimeout(() => {
      gsap.to(".loader-container", {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => {
          onLoadingComplete();
        },
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <div className="loader-container fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Loading Text */}
      <div className="text-center">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-8 opacity-90"
          style={{ fontFamily: "Playfair Display", letterSpacing: "-0.05em" }}>
          CarShow
        </h1>

        {/* Animated Loading Bar */}
        <div className="w-48 sm:w-64 h-1 bg-gray-700 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-red-600 rounded-full"
            style={{
              animation: "loading 2s ease-in-out forwards",
            }}
          />
        </div>

        <p className="text-gray-400 text-xs sm:text-sm tracking-widest uppercase">
          Loading Experience
        </p>
      </div>

      <style>{`
        @keyframes loading {
          0% {
            width: 0%;
          }
          50% {
            width: 100%;
          }
          100% {
            width: 100%;
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Loading;
