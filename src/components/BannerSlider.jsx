import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BannerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Pure graphic landscape banner images with pre-designed text inside the image
  const banners = [
    {
      id: 'ad-banner-1',
      image: '/ad-banner.png',
      alt: 'Sri Padmavati Restaurant - Real Taste Pure Veg & Diwali Special',
      link: '/order',
    },
  ];

  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, banners.length]);

  const prevSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const slide = banners[currentSlide];

  return (
    <div 
      className="w-full bg-[#133E18] overflow-hidden relative select-none border-b-2 border-emerald-600/30 shadow-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="w-full relative">
        {/* Clickable Banner Image - Landscape Filled with Zero Typed Text */}
        <Link 
          to={slide.link} 
          className="block w-full cursor-pointer group"
          title="Click to Order Online - Sri Padmavati Restaurant"
        >
          <div className="w-full aspect-[16/7] sm:aspect-[16/6] md:aspect-[21/8] lg:aspect-[24/8] max-h-[480px] overflow-hidden bg-stone-900 flex items-center justify-center">
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.01]"
              loading="eager"
            />
          </div>
        </Link>

        {/* Carousel Arrow Controls (Visible when multiple banners exist) */}
        {banners.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs border border-white/20 transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs border border-white/20 transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs border border-white/10">
              {banners.map((b, index) => (
                <button
                  key={b.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentSlide(index);
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? 'w-6 bg-emerald-400 shadow-veg-glow'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
