import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, ShoppingBag, MoonStar, PhoneCall } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const { totalItemsCount } = useCart();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Menu', path: '/menu', icon: UtensilsCrossed },
    {
      label: 'Order',
      path: '/order',
      icon: ShoppingBag,
      isOrder: true,
      badge: totalItemsCount,
    },
    { label: 'Specials', path: '/girivalam', icon: MoonStar, special: true },
    { label: 'Contact', path: '/contact', icon: PhoneCall },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#ffffff]/95 backdrop-blur-md border-t border-[#650709]/15 shadow-[0_-6px_25px_rgba(11,47,32,0.08)] px-2 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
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
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${
                    active
                      ? 'bg-[#3d0406] text-[#f7eaea] ring-4 ring-[#f7eaea]'
                      : 'bg-[#650709] text-white ring-4 ring-[#ffffff]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#c69b52] text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#ffffff]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] font-bold tracking-tight mt-1 ${active ? 'text-[#650709]' : 'text-[#686a63]'}`}>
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
                active ? 'text-[#650709] font-bold' : 'text-[#686a63] hover:text-[#650709]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4px]' : 'stroke-[1.7px]'}`} />
                {item.special && (
                  <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#c69b52]" />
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
