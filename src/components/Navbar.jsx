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
  ChevronRight,
  Leaf
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import VegBadge from './VegBadge';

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
      {/* Top Banner with Vibrant Veg Green & Gold */}
      <div className="bg-gradient-to-r from-[#133E18] via-[#1B5E20] to-[#133E18] text-white text-xs py-1.5 px-4 shadow-xs border-b border-emerald-800/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 text-[11px] md:text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-semibold text-emerald-200">100% Pure Sattvic Vegetarian</span>
            </span>
            <span className="hidden sm:inline text-white/40">•</span>
            <span className="hidden sm:flex items-center gap-1 text-spr-sand">
              <MapPin className="w-3.5 h-3.5 text-spr-gold" />
              <span>Thiruvannamalai (350m to Raja Gopuram)</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 text-spr-gold font-medium">
              <Clock className="w-3.5 h-3.5 text-spr-gold" />
              <span>6:30 AM – 10:30 PM Daily</span>
            </span>
            <a 
              href="tel:+919443215678" 
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded-lg text-white font-bold transition-colors"
            >
              <Phone className="w-3 h-3 text-spr-gold" />
              <span>+91 94432 15678</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-200 border-b ${
          isScrolled 
            ? 'bg-white/98 backdrop-blur-md shadow-royal border-spr-green/20 py-2' 
            : 'bg-white/95 backdrop-blur-sm border-spr-sand py-2.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo with Vibrant Veg Badge */}
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-spr-green-forest border-2 border-spr-gold flex items-center justify-center text-spr-gold shadow-md group-hover:scale-105 transition-transform">
                <span className="font-royal text-xl md:text-2xl font-bold tracking-tight">SP</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-royal text-lg md:text-2xl font-bold tracking-wide text-spr-green-forest">
                    Sri Padmavati
                  </span>
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider">
                      Pure Veg
                    </span>
                  </div>
                </div>
                <p className="text-[10px] md:text-xs text-stone-500 tracking-wider uppercase font-medium">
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
                  className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive(link.path)
                      ? 'text-white bg-spr-green-forest shadow-xs'
                      : 'text-stone-700 hover:text-spr-green-forest hover:bg-emerald-50'
                  } ${link.highlight && !isActive(link.path) ? 'text-emerald-800 bg-emerald-50 border border-emerald-200' : ''}`}
                >
                  {link.highlight && <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>}
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Table Booking Modal Trigger */}
              <button
                onClick={() => setIsTableModalOpen(true)}
                className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-spr-green-forest bg-spr-green-light hover:bg-emerald-100 border border-emerald-300 transition-colors shadow-xs active-press"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Reserve Table</span>
              </button>

              {/* Dedicated Order Online Route CTA */}
              <Link
                to="/order"
                className="relative inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-spr-green-forest hover:bg-spr-green-dark shadow-md hover:shadow-veg-glow transition-all active-press"
              >
                <ShoppingBag className="w-4 h-4 text-spr-sand" />
                <span>Order Online</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping"></span>
              </Link>

              {/* Cart Drawer Trigger Button */}
              <button
                onClick={openCart}
                aria-label="View Shopping Cart"
                className="relative p-2.5 rounded-xl bg-spr-green-light hover:bg-emerald-100 border border-emerald-300 text-stone-800 transition-colors shadow-xs active-press"
              >
                <ShoppingBag className="w-5 h-5 text-spr-green-forest" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs animate-bounce">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 rounded-xl text-stone-700 hover:text-spr-green-forest hover:bg-emerald-50 transition-colors"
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
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                    isActive(link.path)
                      ? 'bg-spr-green-forest text-white'
                      : 'text-stone-700 hover:bg-emerald-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {link.highlight && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>}
                    <span>{link.name}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isActive(link.path) ? 'text-white' : 'text-stone-400'}`} />
                </Link>
              ))}

              <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsTableModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-spr-green-forest bg-spr-green-light border border-emerald-300 flex items-center justify-center gap-2"
                >
                  <CalendarCheck className="w-4 h-4 text-emerald-700" />
                  <span>Reserve Table / QR Menu</span>
                </button>
                <Link
                  to="/order"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold text-white bg-spr-green-forest flex items-center justify-center gap-2 shadow-sm"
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
