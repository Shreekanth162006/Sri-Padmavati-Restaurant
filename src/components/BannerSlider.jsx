import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BannerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Widescreen landscape banners from Images/Banners/ (clean graphic with pre-designed text inside)
  const banners = [
    {
      id: 'banner-1',
      image: '/images/Banners/Banner-1.png',
      alt: 'Sri Padmavati Restaurant Banner 1',
      link: '/order',
    },
    {
      id: 'banner-2',
      image: '/images/Banners/Banner-2.png',
      alt: 'Sri Padmavati Restaurant Banner 2',
      link: '/order',
    },
    {
      id: 'banner-3',
      image: '/images/Banners/Banner-3.png',
      alt: 'Sri Padmavati Restaurant Banner 3',
      link: '/order',
    },
    {
      id: 'banner-4',
      image: '/images/Banners/Banner-4.png',
      alt: 'Sri Padmavati Restaurant Banner 4',
      link: '/order',
    },
  ];

  // Auto slide smoothly every 4.5 seconds
  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4500);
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
              key={slide.id}
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-[1.01] animate-fade-in"
              loading="eager"
            />
          </div>
        </Link>

        {/* Carousel Arrow Controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous Banner"
          className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition-all hover:scale-105 active:scale-95 shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next Banner"
          className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition-all hover:scale-105 active:scale-95 shadow-lg"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-black/45 px-3 py-1 sm:py-1.5 rounded-full backdrop-blur-xs border border-white/15">
          {banners.map((b, index) => (
            <button
              key={b.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrentSlide(index);
              }}
              aria-label={`Go to banner ${index + 1}`}
              className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? 'w-7 sm:w-8 bg-emerald-400 shadow-veg-glow'
                  : 'w-2 sm:w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
