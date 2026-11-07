import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ShoppingBag, 
  UtensilsCrossed, 
  HeartHandshake, 
  ShieldCheck, 
  Star, 
  Clock, 
  MapPin, 
  Phone, 
  Moon, 
  Coffee, 
  Award,
  ChevronRight,
  Flame,
  CheckCircle2,
  Leaf
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { REVIEWS_LIST, REVIEWS_STATS } from '../data/reviewsData';
import { useCart } from '../context/CartContext';
import VegBadge from '../components/VegBadge';

export default function Home() {
  const { addToCart, setQuickViewItem, openCart, setIsTableModalOpen } = useCart();

  // Top signature dishes
  const signatureDishes = MENU_ITEMS.filter(item => item.isChefSpecial || item.isBestseller).slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      
      {/* SECTION 1: ROYAL HERO SECTION WITH CLEAR VISIBLE TEMPLE & LUSH VEG THEME */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-6 pb-14 sm:pb-20">
        
        {/* Crystal Clear Temple Background (Vivid & Distinct, No heavy blur) */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=2200&q=85"
            alt="Arunachaleswara Temple Raja Gopuram Thiruvannamalai"
            className="w-full h-full object-cover object-center filter contrast-105 brightness-95"
          />
          {/* Subtle light vignette so temple architecture stays prominently visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE] via-black/35 to-black/50" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full animate-fade-in">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Glassmorphism Royal Card with Crisp Readable Text */}
            <div className="lg:col-span-8 bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 md:p-12 border-2 border-emerald-600/40 shadow-2xl space-y-6">
              
              {/* Vibrant Veg & Temple Proximity Badges */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-900 shadow-xs">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></div>
                  <span className="text-xs font-extrabold tracking-wider uppercase">
                    100% Pure Sattvic Veg
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-spr-sand border border-spr-gold text-stone-800 shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-spr-green-forest" />
                  <span className="text-xs font-bold">
                    350m from Arunachaleswara Raja Gopuram
                  </span>
                </div>
              </div>

              {/* Main Headline & Tagline */}
              <div className="space-y-2">
                <h1 className="font-royal text-3xl sm:text-5xl md:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
                  Sri Padmavati <span className="text-spr-green-forest block sm:inline">Restaurant</span>
                </h1>
                <p className="font-royal italic text-lg sm:text-2xl text-amber-900 font-semibold">
                  A Royal Taste of Vegetarian Tradition
                </p>
              </div>

              {/* Supporting Text */}
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl">
                Experience authentic South Indian pure vegetarian dining in the sacred presence of Mount Arunachala. Crispy golden ghee roast dosas, fragrant maharaja thalis, and temple prasadam cooked with pure cow ghee.
              </p>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/order"
                  className="px-7 py-3.5 rounded-2xl bg-spr-green-forest hover:bg-spr-green-dark text-white font-extrabold text-sm shadow-lg hover:shadow-veg-glow transition-all flex items-center justify-center gap-2.5 active-press group"
                >
                  <ShoppingBag className="w-4 h-4 text-spr-sand group-hover:scale-110 transition-transform" />
                  <span>Order Online Now (/order)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/menu"
                  className="px-6 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-spr-green-forest border-2 border-emerald-600 font-extrabold text-sm shadow-xs transition-all flex items-center justify-center gap-2 active-press"
                >
                  <UtensilsCrossed className="w-4 h-4 text-emerald-700" />
                  <span>Explore Pure Veg Menu</span>
                </Link>
              </div>

              {/* Key Trust Highlights with Lush Green Accents */}
              <div className="pt-4 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Leaf className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-emerald-950">100% Veg</p>
                    <p className="text-[10px] text-stone-500">Pure Cow Ghee</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-stone-900">Jain Options</p>
                    <p className="text-[10px] text-stone-500">No Onion, No Garlic</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-stone-900">4.8★ Rating</p>
                    <p className="text-[10px] text-stone-500">2,450+ Pilgrims</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-stone-900">Open 7 Days</p>
                    <p className="text-[10px] text-stone-500">6:30 AM - 10:30 PM</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Card: Dedicated Temple Landmark Showcase Badge */}
            <div className="lg:col-span-4 bg-white/95 backdrop-blur-md rounded-3xl p-5 border-2 border-emerald-600/40 shadow-2xl space-y-3.5">
              
              <div className="relative rounded-2xl overflow-hidden border border-emerald-300 shadow-md h-48 bg-stone-900 group">
                <img
                  src="https://images.unsplash.com/photo-1621847468516-1ed5d0df56fe?auto=format&fit=crop&w=800&q=80"
                  alt="Arunachaleswarar Temple Gopuram Detail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2.5 left-2.5 bg-emerald-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-300" />
                  <span>Arunachaleswara Gopuram</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-emerald-900">Temple City Dining</span>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">350m Away</span>
                </div>
                <h4 className="font-royal text-base font-bold text-stone-900 mt-1">
                  Arunachaleswara Sacred Landmark
                </h4>
                <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                  Located steps away from the historic East Raja Gopuram, Sri Padmavati offers the ideal sanctuary to break your fast or enjoy a royal family feast.
                </p>
              </div>

              <div className="pt-1 flex flex-col gap-2">
                <button
                  onClick={() => setIsTableModalOpen(true)}
                  className="w-full py-2.5 rounded-xl bg-spr-green-forest hover:bg-spr-green-dark text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MapPin className="w-3.5 h-3.5 text-spr-sand" />
                  <span>Reserve Table Near Temple</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2: WELCOME TO SPR & 100% SATTVIC VEG PROMISE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 border-2 border-emerald-500/30 shadow-royal">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase border border-emerald-300">
                <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                <span>100% Pure Vegetarian Hospitality</span>
              </div>
              
              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-stone-900 leading-snug">
                Welcome to Sri Padmavati Restaurant
              </h2>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                In the holy town of Thiruvannamalai, pure vegetarian dining is treated as a sacred offering. Sri Padmavati Restaurant brings royal, light, and pristine dining to pilgrims, travelers, and local families.
              </p>

              <div className="space-y-3 pt-2 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5 border border-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  </div>
                  <p><strong>100% Pure Cow Ghee & Cold-Pressed Oils:</strong> Zero palm oil or chemical adulterants. Every podi thatte idli, dosa, and sweet is prepared with pure golden ghee.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5 border border-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  </div>
                  <p><strong>Lush Sand & Emerald Sanctuary:</strong> Dine in a peaceful, fully air-conditioned court styled with calming beach sand tones, soft gold, and natural green foliage.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5 border border-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  </div>
                  <p><strong>Dedicated Jain & Girivalam Vrat Options:</strong> Specially curated no-onion, no-garlic fasting dishes prepared in separate sattvic cookware.</p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-spr-green-forest hover:text-spr-green-dark"
                >
                  <span>Read Our Heritage & Kitchen Standards</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => setIsTableModalOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-spr-green-forest border border-emerald-300"
                >
                  Reserve Table / QR View
                </button>
              </div>
            </div>

            {/* Imagery Grid with Temple & Food */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-3 sm:space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
                    alt="Steaming Hot Podi Idlis"
                    className="rounded-2xl shadow-md object-cover h-44 sm:h-56 w-full border-2 border-emerald-200"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
                    alt="Degree Filter Coffee"
                    className="rounded-2xl shadow-md object-cover h-36 sm:h-44 w-full border-2 border-emerald-200"
                  />
                </div>

                <div className="space-y-3 sm:space-y-4 pt-6">
                  <img
                    src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
                    alt="Maharaja Royal Thali"
                    className="rounded-2xl shadow-md object-cover h-36 sm:h-44 w-full border-2 border-emerald-200"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80"
                    alt="Temple Devotee Ambience"
                    className="rounded-2xl shadow-md object-cover h-44 sm:h-56 w-full border-2 border-emerald-200"
                  />
                </div>
              </div>

              {/* Floating Green Veg Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-royal-lg border-2 border-emerald-500 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-0.5">
                  <div className="w-3.5 h-3.5 border-2 border-emerald-600 rounded-[3px] p-0.5 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                  </div>
                  <p className="font-royal text-lg font-extrabold text-emerald-900">100% Pure Veg</p>
                </div>
                <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Zero Non-Veg • Certified Pure</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: SIGNATURE PURE VEG FOOD HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase border border-emerald-300">
            Pure Vegetarian Delicacies
          </span>
          <h2 className="font-royal text-3xl sm:text-4xl font-bold text-stone-900">
            Royal Signature Dishes
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Handcrafted vegetarian treasures prepared using time-honored recipes, pure ghee, and unhurried devotion.
          </p>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {signatureDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-app-card hover:shadow-royal transition-all duration-300 flex flex-col group"
            >
              {/* Image Banner */}
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <VegBadge isJain={dish.isJain} />
                  {dish.isBestseller && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-stone-900 shadow-xs">
                      Bestseller
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-xl text-xs font-bold text-stone-800 shadow-xs flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{dish.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-royal text-lg font-bold text-stone-900 group-hover:text-spr-green-forest transition-colors">
                      {dish.name}
                    </h3>
                  </div>

                  {dish.tamilName && (
                    <p className="text-xs text-spr-green-forest font-semibold">
                      {dish.tamilName}
                    </p>
                  )}

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                {/* Pricing & Add Trigger */}
                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-400 block font-medium">Price</span>
                    <span className="font-royal text-xl font-bold text-stone-900">
                      ₹{dish.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuickViewItem(dish)}
                      className="p-2.5 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors text-xs font-semibold"
                      title="View Details"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => {
                        addToCart(dish, 1);
                        openCart();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-spr-green-forest hover:bg-spr-green-dark text-white text-xs font-extrabold shadow-xs transition-all active-press flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center pt-10">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-spr-green-light hover:bg-emerald-100 text-spr-green-forest border-2 border-emerald-600 font-extrabold text-sm shadow-xs transition-all active-press"
          >
            <span>View Complete Pure Veg Menu (8+ Categories)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 4: SPR 360° GIRIVALAM & TEMPLE SERVICE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#133E18] via-[#1B5E20] to-[#133E18] text-spr-sand p-6 sm:p-10 lg:p-12 shadow-royal-lg border-2 border-emerald-500/40">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 text-emerald-300 text-xs font-extrabold uppercase tracking-wider border border-emerald-400/40">
                <Moon className="w-3.5 h-3.5 fill-current" />
                <span>Monthly Girivalam & Devotee Fasting Service</span>
              </div>

              <h2 className="font-royal text-2xl sm:text-4xl font-bold text-white leading-tight">
                Pournami Full-Moon Feasts & Yatri Energy Packs
              </h2>

              <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
                Circumambulating the sacred 14 km path around Mount Arunachala requires pure nourishment. Sri Padmavati prepares dedicated Girivalam Meal Boxes with temple tamarind rice, pepper milagu pongal, soothing curd rice, and cooling herbal water in eco-friendly packing.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <p className="font-bold text-spr-gold">⚡ Pre-Packaged & Fresh</p>
                  <p className="text-[11px] text-spr-sand/70">Pick up in 2 mins or delivered to your car/hotel</p>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <p className="font-bold text-emerald-300">🌿 100% Sattvic Vrat Food</p>
                  <p className="text-[11px] text-spr-sand/70">No onion, no garlic, rock salt options available</p>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <p className="font-bold text-spr-gold">🌙 Extended Night Timings</p>
                  <p className="text-[11px] text-spr-sand/70">Kitchen open all night during Pournami & Karthigai</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/girivalam"
                  className="px-6 py-3 rounded-xl bg-spr-sand hover:bg-spr-cream text-spr-green-forest font-extrabold text-xs shadow-md transition-all active-press"
                >
                  View Girivalam Specials & Schedule
                </Link>

                <Link
                  to="/order"
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md transition-all active-press flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Pre-order Yatri Pack on WhatsApp</span>
                </Link>
              </div>
            </div>

            {/* Quick Promo Card */}
            <div className="lg:col-span-4 bg-white text-stone-800 p-5 rounded-2xl shadow-xl border-2 border-emerald-500 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  Spiritual Pack
                </span>
                <span className="font-royal text-xl font-bold text-spr-green-forest">₹190</span>
              </div>

              <h4 className="font-royal text-base font-bold text-stone-900">
                Arunachala Yatri Energy Meal Box
              </h4>
              <p className="text-[11px] text-stone-600 leading-normal">
                Includes Temple Tamarind Rice, Milagu Pongal, Curd Rice, 2 Banana Appams & Bottled Herbal Cooling Drink.
              </p>

              <button
                onClick={() => {
                  const yatriItem = MENU_ITEMS.find(i => i.id === 'g-1');
                  if (yatriItem) {
                    addToCart(yatriItem, 1);
                    openCart();
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-spr-green-forest hover:bg-spr-green-dark text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm active-press"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Quick Add to Plate</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: CUSTOMER REVIEWS & TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase border border-emerald-300">
              Devotee & Diner Testimonials
            </span>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-stone-900">
              Loved by Pilgrims & Travelers
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border-2 border-emerald-500/30 shadow-xs">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="text-xs">
              <span className="font-extrabold text-stone-900">4.8 / 5.0</span>
              <span className="text-stone-500"> on Google Reviews ({REVIEWS_STATS.totalReviews}+)</span>
            </div>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_LIST.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-6 border border-stone-200 shadow-app-card flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400">{review.date}</span>
                </div>

                <h4 className="font-royal text-base font-bold text-stone-900">
                  "{review.title}"
                </h4>

                <p className="text-xs text-stone-600 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-300"
                />
                <div>
                  <h5 className="text-xs font-bold text-stone-800">{review.name}</h5>
                  <p className="text-[10px] text-stone-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            to="/reviews"
            className="text-xs font-bold text-spr-green-forest hover:text-spr-green-dark inline-flex items-center gap-1.5"
          >
            <span>Read all 2,450+ Genuine Google Reviews</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 6: LOCATION & CONTACT TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-spr-sand/50 rounded-3xl p-6 sm:p-10 border-2 border-emerald-500/30 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="text-xs font-extrabold tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase border border-emerald-300">
                Temple Proximity in Thiruvannamalai
              </span>
              <h2 className="font-royal text-3xl font-bold text-stone-900">
                Convenient Location Near Arunachaleswara Temple
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Located just 350 meters from the historic Raja Gopuram (East Gate) of Sri Arunachaleswarar Temple, Sri Padmavati Restaurant is an oasis for hungry pilgrims, Girivalam walkers, and families.
              </p>

              <div className="space-y-2.5 text-xs text-stone-700 pt-1">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-spr-green-forest shrink-0" />
                  <span>Near Arunachaleswara Temple, East Car Street / Chengam Road, Thiruvannamalai 606601</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-spr-green-forest shrink-0" />
                  <span>Open 6:30 AM to 10:30 PM (All 7 Days)</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-spr-green-forest shrink-0" />
                  <span>Hotline: +91 94432 15678 / +91 4175 224567</span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=Arunachaleswarar+Temple+Thiruvannamalai"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-spr-green-forest text-white text-xs font-bold shadow-xs hover:bg-spr-green-dark transition-colors inline-flex items-center gap-2"
                >
                  <span>Get Driving Directions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-xl bg-white text-stone-800 border border-stone-200 text-xs font-semibold hover:bg-stone-50 transition-colors"
                >
                  Contact & Route Details
                </Link>
              </div>
            </div>

            {/* Embedded Visual Map Preview */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-600/30 shadow-md h-64 sm:h-80 bg-stone-200">
              <iframe
                title="Sri Padmavati Restaurant Thiruvannamalai Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15582.464670086884!2d79.06013636977539!3d12.231267400000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bacc0f3db5e2c53%3A0x67cfafe7a26baea3!2sArulmigu%20Arunachaleswarar%20Temple!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
