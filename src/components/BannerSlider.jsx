import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  ShoppingBag, 
  Sparkles, 
  ArrowRight, 
  Leaf, 
  Gift, 
  MapPin, 
  Clock 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function BannerSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { setIsTableModalOpen } = useCart();

  const banners = [
    {
      id: 'banner-real-taste',
      tag: '100% PURE SATTVIC VEGETARIAN',
      tagIcon: Leaf,
      tagBg: 'bg-emerald-700 text-white',
      title: 'Real Taste of Pure Veg',
      subtitle: 'Traditional Recipes • Pure Cow Ghee • Cold-Pressed Sesame Oils',
      description: 'Experience genuine South Indian culinary purity near Arunachaleswara Temple. Hand-ground chutneys, golden crispy dosas, and slow-cooked sambar with zero compromise.',
      ctaText: 'Order Pure Veg Online',
      ctaLink: '/order',
      secondaryText: 'Explore Menu',
      secondaryLink: '/menu',
      image: '/ad-banner.png',
      fallbackImage: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=80',
      badge: 'Certified Purity',
      gradient: 'from-[#133E18] via-[#1B5E20]/90 to-[#133E18]/80',
    },
    {
      id: 'banner-diwali',
      tag: 'DIWALI & FESTIVE CELEBRATION',
      tagIcon: Sparkles,
      tagBg: 'bg-amber-500 text-stone-950 font-black',
      title: 'Diwali Special: Celebrate with Our Sweets',
      subtitle: 'Royal Pure Ghee Sweets & Authentic Festive Gift Boxes',
      description: 'Sweeten your festive celebrations with Melt-in-mouth Tirunelveli Halwa, Tender Coconut Elaneer Payasam, Shahi Tukda, and Ghee Rava Kesari crafted daily.',
      ctaText: 'Order Festive Sweets Box',
      ctaLink: '/order',
      secondaryText: 'View Dessert Menu',
      secondaryLink: '/menu',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80',
      badge: 'Festive Boxes Available',
      gradient: 'from-[#431407] via-[#78350F]/90 to-[#451A03]/80',
    },
    {
      id: 'banner-temple',
      tag: 'SACRED ARUNACHALESWARA TEMPLE',
      tagIcon: MapPin,
      tagBg: 'bg-spr-sand text-spr-green-forest border border-spr-gold font-bold',
      title: 'Royal Dining at Temple Footsteps',
      subtitle: 'Only 350 Meters from East Raja Gopuram, Thiruvannamalai',
      description: 'The preferred vegetarian sanctuary for pilgrims, devotees, and seekers visiting Arunachala. Peaceful AC dining halls and dedicated family tables.',
      ctaText: 'Reserve Table Near Temple',
      isModalCTA: true,
      secondaryText: 'Get Directions',
      secondaryLink: '/contact',
      image: '/temple.jpg',
      badge: '350m to Raja Gopuram',
      gradient: 'from-[#1C2820] via-[#2A3E2E]/90 to-[#133E18]/80',
    },
    {
      id: 'banner-girivalam',
      tag: 'MONTHLY POURNAMI SPECIAL',
      tagIcon: Sparkles,
      tagBg: 'bg-emerald-900 text-emerald-200 border border-emerald-500',
      title: 'Girivalam Yatri Energy Meal Packs',
      subtitle: 'Specially Packed for the 14 km Sacred Walk',
      description: 'Temple Puliyodarai, Pepper Milagu Pongal, Curd Rice & cooling herbal drinks packed fresh in eco-friendly containers for yatris circumambulating Arunachala.',
      ctaText: 'Pre-order Yatri Packs',
      ctaLink: '/girivalam',
      secondaryText: 'View Fasting Menu',
      secondaryLink: '/order',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
      badge: 'Extended 24h Service',
      gradient: 'from-[#064E3B] via-[#047857]/90 to-[#064E3B]/80',
    },
  ];

  // Auto slide every 5.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, banners.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const slide = banners[currentSlide];
  const TagIcon = slide.tagIcon;

  return (
    <div 
      className="w-full bg-[#133E18] text-white overflow-hidden relative border-b-2 border-emerald-500/40 shadow-md select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto relative min-h-[220px] sm:min-h-[260px] md:min-h-[280px] lg:min-h-[300px] flex items-center">
        
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={slide.image}
            alt={slide.title}
            onError={(e) => {
              if (slide.fallbackImage && e.target.src !== slide.fallbackImage) {
                e.target.src = slide.fallbackImage;
              }
            }}
            className="w-full h-full object-cover object-center transition-all duration-700 filter brightness-90"
          />
          {/* Rich Multilayer Gradient so text is vibrant, legible and elegant */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
          <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/60 pointer-events-none" />
        </div>

        {/* Banner Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-7 flex flex-col justify-center">
          <div className="max-w-2xl space-y-2 sm:space-y-3 animate-fade-in" key={slide.id}>
            
            {/* Top Tag & Badge */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider shadow-sm ${slide.tagBg}`}>
                <TagIcon className="w-3.5 h-3.5" />
                <span>{slide.tag}</span>
              </span>

              <span className="text-[11px] font-bold text-amber-300 bg-black/40 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-amber-300/30">
                ✨ {slide.badge}
              </span>
            </div>

            {/* Title & Subtitle */}
            <div className="space-y-1">
              <h2 className="font-royal text-xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight drop-shadow-sm">
                {slide.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-amber-200/95 tracking-wide">
                {slide.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="hidden sm:block text-xs sm:text-[13px] text-emerald-100/90 leading-relaxed max-w-xl">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex items-center gap-2.5 sm:gap-3">
              {slide.isModalCTA ? (
                <button
                  onClick={() => setIsTableModalOpen(true)}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-extrabold text-xs sm:text-sm shadow-md transition-all active-press flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-stone-950" />
                  <span>{slide.ctaText}</span>
                </button>
              ) : (
                <Link
                  to={slide.ctaLink}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs sm:text-sm shadow-md transition-all active-press flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{slide.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}

              {slide.secondaryLink && (
                <Link
                  to={slide.secondaryLink}
                  className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 font-bold text-xs sm:text-sm transition-all"
                >
                  {slide.secondaryText}
                </Link>
              )}
            </div>

          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs border border-white/20 transition-all hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs border border-white/20 transition-all hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {banners.map((b, index) => (
            <button
              key={b.id}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? 'w-7 bg-emerald-400 shadow-veg-glow'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
