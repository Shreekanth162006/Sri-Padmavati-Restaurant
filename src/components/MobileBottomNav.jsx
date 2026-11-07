import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, ShoppingBag, MoonStar, PhoneCall } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const { totalItemsCount, openCart } = useCart();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Menu', path: '/menu', icon: UtensilsCrossed },
    { 
      label: 'Order', 
      path: '/order', 
      icon: ShoppingBag, 
      isOrder: true, 
      badge: totalItemsCount 
    },
    { label: 'Girivalam', path: '/girivalam', icon: MoonStar, special: true },
    { label: 'Contact', path: '/contact', icon: PhoneCall },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-spr-gold/30 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          if (item.isOrder) {
            return (
              <Link
                key={item.label}
                to={item.path}
                className="relative flex flex-col items-center justify-center -mt-5"
              >
                <div className={`w-13 h-13 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${
                  active 
                    ? 'bg-spr-green-forest text-spr-sand ring-4 ring-spr-sand' 
                    : 'bg-spr-green-forest text-white ring-4 ring-white'
                }`}>
                  <Icon className="w-6 h-6" />
                  {item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-900 font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-bold tracking-tight mt-1 ${active ? 'text-spr-green-forest' : 'text-stone-600'}`}>
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
                active 
                  ? 'text-spr-green-forest font-bold' 
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
                {item.special && (
                  <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                )}
              </div>
              <span className={`text-[10px] mt-1 ${active ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
