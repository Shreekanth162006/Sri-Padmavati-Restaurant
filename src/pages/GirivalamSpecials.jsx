import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Moon, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  ShoppingBag, 
  Users, 
  Phone, 
  Clock,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { useCart, WHATSAPP_PHONE } from '../context/CartContext';
import VegBadge from '../components/VegBadge';

export default function GirivalamSpecials() {
  const { addToCart, openCart } = useCart();
  const girivalamItems = MENU_ITEMS.filter(i => i.category === 'girivalam');

  const upcomingPournamiDates = [
    { month: 'November 2026', festival: 'Karthigai Deepam Maha Pournami', timing: 'Starts 4:15 PM to Next Day 6:30 PM', specialBadge: 'Grand Deepam' },
    { month: 'December 2026', festival: 'Margazhi Pournami Girivalam', timing: 'Starts 7:20 PM to Next Day 8:40 PM', specialBadge: 'Auspicious' },
    { month: 'January 2027', festival: 'Thai Poosam & Pournami', timing: 'Starts 5:30 AM to Next Day 7:15 AM', specialBadge: 'Upcoming' },
  ];

  return (
    <div className="space-y-16 sm:space-y-20 pb-20 pt-6">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-royal-green text-spr-sand py-16 sm:py-24 rounded-3xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-2 border-spr-gold shadow-royal-lg">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 border border-amber-300/30 text-xs font-bold uppercase tracking-wider">
            <Moon className="w-3.5 h-3.5 fill-current" />
            <span>Thiruvannamalai Sacred Tradition</span>
          </div>

          <h1 className="font-royal text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Girivalam & Pournami Special Dining
          </h1>

          <p className="text-sm sm:text-base text-spr-sand/90 leading-relaxed">
            Circumambulating the sacred 14 km perimeter of Arunachala Hill on Pournami (Full Moon) night is a transformative journey. Sri Padmavati Restaurant supports devotees with pure sattvic vrat food, lightweight travel meal boxes, and all-night dining hospitality.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/order"
              className="px-6 py-3 rounded-xl bg-spr-sand text-spr-green-forest hover:bg-spr-cream font-bold text-xs shadow-md transition-all active-press flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Pre-order Yatri Pack on WhatsApp</span>
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('🙏 Vanakkam! We have a devotee group visiting Thiruvannamalai for Girivalam and would like to arrange group dining/meal boxes.')}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs transition-all active-press flex items-center gap-2"
            >
              <Users className="w-4 h-4" />
              <span>Group / Bus Devotee Catering Inquiry</span>
            </a>
          </div>
        </div>
      </section>

      {/* Special Girivalam Dishes Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-spr-gold-royal">
            Prasadam & Energy Packs
          </span>
          <h2 className="font-royal text-3xl font-bold text-stone-900">
            Specially Prepared for Arunachala Yatris
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Packed in eco-friendly banana leaves and leak-proof boxes, designed to stay hot and fresh during your 14 km walk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {girivalamItems.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-app-card hover:shadow-royal transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <VegBadge isJain={dish.isJain} />
                </div>
                <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-xs text-white px-2.5 py-1 rounded-xl text-xs font-semibold">
                  {dish.tamilName}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-royal text-lg font-bold text-stone-900">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="font-royal text-xl font-bold text-stone-900">
                    ₹{dish.price}
                  </span>

                  <button
                    onClick={() => {
                      addToCart(dish, 1);
                      openCart();
                    }}
                    className="px-4 py-2 rounded-xl bg-spr-green-forest hover:bg-spr-green-dark text-white text-xs font-bold shadow-xs transition-all active-press flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Plate</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Girivalam Schedule & Fasting Guidelines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Upcoming Dates */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-spr-green-forest font-bold text-sm">
              <Calendar className="w-4 h-4" />
              <span>Upcoming Thiruvannamalai Girivalam Dates</span>
            </div>

            <div className="space-y-3">
              {upcomingPournamiDates.map((item, index) => (
                <div key={index} className="p-4 rounded-2xl bg-spr-sand/30 border border-spr-gold/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full uppercase">
                      {item.specialBadge}
                    </span>
                    <h4 className="font-royal text-base font-bold text-stone-900 mt-1">
                      {item.festival}
                    </h4>
                    <p className="text-xs text-stone-500 mt-0.5">{item.timing}</p>
                  </div>
                  <Clock className="w-5 h-5 text-spr-gold-royal shrink-0" />
                </div>
              ))}
            </div>

            <p className="text-[11px] text-stone-500 italic">
              * Note: Sri Padmavati Restaurant remains open with 24-hour service during the peak Girivalam window.
            </p>
          </div>

          {/* Sattvic Fasting & Vrat Assurance */}
          <div className="bg-spr-sand/50 rounded-3xl p-6 sm:p-8 border border-spr-gold/40 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-spr-green-forest font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Devotee Fasting (Vrat) Guidelines</span>
            </div>

            <div className="space-y-3 text-xs text-stone-700">
              <div className="p-3 bg-white rounded-xl border border-stone-200">
                <p className="font-bold text-stone-900">1. Zero Onion & Zero Garlic</p>
                <p className="text-stone-600 mt-0.5">Special vrat sections prepared in separate cookware with rock salt (Sendha Namak).</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-stone-200">
                <p className="font-bold text-stone-900">2. Digestion-Friendly Herbs</p>
                <p className="text-stone-600 mt-0.5">Dishes tempered with crushed black pepper, ginger, and curry leaves to sustain energy during the night walk.</p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-stone-200">
                <p className="font-bold text-stone-900">3. Yatri Pack Hotel Delivery</p>
                <p className="text-stone-600 mt-0.5">We deliver bulk meal boxes directly to ashram guest houses, hotels, and tourist buses.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/order"
                className="w-full py-3 bg-spr-green-forest text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Order Fasting Meals Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
