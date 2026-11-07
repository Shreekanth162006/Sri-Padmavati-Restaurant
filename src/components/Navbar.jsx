import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, 
  Phone, 
  Menu as MenuIcon, 
  X, 
  MapPin, 
  Clock, 
  Sparkles,
  CalendarCheck,
  ChevronRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItemsCount, openCart, setIsTableModalOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About SPR', path: '/about' },
    { name: 'Our Menu', path: '/menu' },
    { name: 'Girivalam Specials', path: '/girivalam', highlight: true },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Spiritual / Operational Notice Banner */}
      <div className="bg-spr-green-forest text-spr-sand text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] md:text-xs">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-spr-gold" />
              <span>Thiruvannamalai (Near Arunachaleswara Temple)</span>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-spr-gold" />
              <span>6:30 AM – 10:30 PM Daily</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 text-spr-gold font-medium">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Pournami Girivalam Bookings Open</span>
            </span>
            <a 
              href="tel:+919443215678" 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-spr-gold" />
              <span className="font-semibold">+91 94432 15678</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-200 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-royal border-spr-gold/30 py-2.5' 
            : 'bg-white/90 backdrop-blur-sm border-spr-sand py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-spr-green-forest border-2 border-spr-gold flex items-center justify-center text-spr-gold shadow-sm group-hover:scale-105 transition-transform">
                <span className="font-royal text-xl md:text-2xl font-bold tracking-tight">SP</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-royal text-lg md:text-2xl font-bold tracking-wide text-spr-green-dark">
                    Sri Padmavati
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-spr-sand text-spr-green-forest border border-spr-gold/40">
                    Veg
                  </span>
                </div>
                <p className="text-[10px] md:text-xs text-stone-500 tracking-wider uppercase">
                  Royal Dining • Thiruvannamalai
                </p>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? 'text-spr-green-forest bg-spr-sand/70 font-semibold shadow-xs'
                      : 'text-stone-700 hover:text-spr-green-forest hover:bg-stone-50'
                  } ${link.highlight ? 'text-amber-800 bg-amber-50/80 border border-amber-200/60' : ''}`}
                >
                  {link.highlight && <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5 animate-pulse"></span>}
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Table Booking Modal Trigger */}
              <button
                onClick={() => setIsTableModalOpen(true)}
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-spr-green-forest bg-spr-sand/60 hover:bg-spr-sand border border-spr-gold/50 transition-colors shadow-xs active-press"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-spr-gold-royal" />
                <span>Reserve Table</span>
              </button>

              {/* Dedicated Order Online Route CTA */}
              <Link
                to="/order"
                className="relative inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-spr-green-forest hover:bg-spr-green-dark shadow-md hover:shadow-lg transition-all active-press"
              >
                <span>Order Online</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
              </Link>

              {/* Cart Drawer Trigger Button */}
              <button
                onClick={openCart}
                aria-label="View Shopping Cart"
                className="relative p-2.5 rounded-xl bg-spr-sand/80 hover:bg-spr-sand border border-spr-gold/40 text-stone-800 transition-colors shadow-xs active-press"
              >
                <ShoppingBag className="w-5 h-5 text-spr-green-forest" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-spr-green-forest text-spr-sand text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-scale-in">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 rounded-xl text-stone-700 hover:text-spr-green-forest hover:bg-stone-100 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-3 pb-6 shadow-xl animate-fade-in">
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    isActive(link.path)
                      ? 'bg-spr-sand text-spr-green-forest font-bold'
                      : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {link.highlight && <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>}
                    <span>{link.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </Link>
              ))}

              <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsTableModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-spr-green-forest bg-spr-sand border border-spr-gold/40 flex items-center justify-center gap-2"
                >
                  <CalendarCheck className="w-4 h-4 text-spr-gold-royal" />
                  <span>Reserve Table / QR Menu</span>
                </button>
                <Link
                  to="/order"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-spr-green-forest flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-spr-sand" />
                  <span>Start Food Order (/order)</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
