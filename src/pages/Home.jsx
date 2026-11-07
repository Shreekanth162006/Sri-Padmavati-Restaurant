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
  CheckCircle2
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { REVIEWS_LIST, REVIEWS_STATS } from '../data/reviewsData';
import { useCart } from '../context/CartContext';
import VegBadge from '../components/VegBadge';

export default function Home() {
  const { addToCart, setQuickViewItem, openCart, setIsTableModalOpen } = useCart();

  // Pick top signature dishes
  const signatureDishes = MENU_ITEMS.filter(item => item.isChefSpecial || item.isBestseller).slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      
      {/* SECTION 1: ROYAL HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-spr-sand/30 pt-6 pb-12 sm:pb-20">
        {/* Background Decorative Temple Elements */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=2000&q=80"
            alt="Thiruvannamalai Arunachala Temple Background"
            className="w-full h-full object-cover object-center opacity-25 filter blur-[1px] transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F4EBDD]/90 via-[#F4EBDD]/70 to-[#FAF6EE]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8 animate-fade-in">
          
          {/* Spiritual Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-spr-gold shadow-sm backdrop-blur-xs">
            <Sparkles className="w-4 h-4 text-spr-gold-royal" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-spr-green-forest uppercase">
              Thiruvannamalai • Sacred Arunachala Foothills
            </span>
          </div>

          {/* Main Headline & Tagline */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="font-royal text-4xl sm:text-6xl md:text-7xl font-extrabold text-stone-900 tracking-tight leading-[1.15]">
              Sri Padmavati <span className="gold-gradient-text block sm:inline">Restaurant</span>
            </h1>
            <p className="font-royal italic text-xl sm:text-2xl md:text-3xl text-spr-green-forest font-medium">
              A Royal Taste of Vegetarian Tradition
            </p>
          </div>

          {/* Supporting Text */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-stone-600 leading-relaxed font-normal">
            Experience authentic South Indian tiffin, grand maharaja thalis, and sattvic delicacies crafted with pure country cow ghee in a tranquil, light royal sanctuary.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            {/* Separate Order Route /order as strictly requested */}
            <Link
              to="/order"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-spr-green-forest hover:bg-spr-green-dark text-white font-bold text-sm sm:text-base shadow-royal hover:shadow-royal-lg transition-all flex items-center justify-center gap-2.5 active-press group"
            >
              <ShoppingBag className="w-5 h-5 text-spr-sand group-hover:scale-110 transition-transform" />
              <span>Order Online Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/menu"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-spr-sand/70 text-spr-green-forest border-2 border-spr-gold/60 font-bold text-sm sm:text-base shadow-xs transition-all flex items-center justify-center gap-2 active-press"
            >
              <UtensilsCrossed className="w-4 h-4 text-spr-gold-royal" />
              <span>Explore Royal Menu</span>
            </Link>
          </div>

          {/* Key Trust Highlights */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left">
            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-spr-gold/30 shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-spr-sand flex items-center justify-center text-spr-green-forest shrink-0">
                <VegBadge />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-800">100% Pure Veg</p>
                <p className="text-[10px] text-stone-500">Sattvic & Jain Options</p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-spr-gold/30 shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 shrink-0">
                <Award className="w-4 h-4 text-amber-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-800">Pure Cow Ghee</p>
                <p className="text-[10px] text-stone-500">Zero Adulteration</p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-spr-gold/30 shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
                <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-800">4.8★ Google Rated</p>
                <p className="text-[10px] text-stone-500">2,450+ Pilgrim Reviews</p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-2xl border border-spr-gold/30 shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-spr-sand flex items-center justify-center text-spr-green-forest shrink-0">
                <MapPin className="w-4 h-4 text-spr-green-forest" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-800">Temple Proximity</p>
                <p className="text-[10px] text-stone-500">350m to Raja Gopuram</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: WELCOME TO SPR & SATTIC HOSPITALITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 border border-spr-gold/40 shadow-royal">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-spr-gold-royal uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Hospitality of Arunachala</span>
              </div>
              
              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-stone-900 leading-snug">
                Welcome to Sri Padmavati Restaurant
              </h2>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                In the holy town of Thiruvannamalai, dining is not merely an activity—it is a sacred offering. Sri Padmavati Restaurant was founded with the aspiration to bring royal, light, and pristine dining to pilgrims, travelers, and local families.
              </p>

              <div className="space-y-3 pt-2 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-spr-sand flex items-center justify-center text-spr-green-forest shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-spr-green-forest" />
                  </div>
                  <p><strong>Aromatic Traditional Cooking:</strong> Fresh coconut chutneys ground thrice daily, fragrant rasam made with country tomatoes, and hand-beaten filter coffee.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-spr-sand flex items-center justify-center text-spr-green-forest shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-spr-green-forest" />
                  </div>
                  <p><strong>Royal Sand & Gold Ambience:</strong> Relax in an air-conditioned dining sanctuary featuring calming beach sand tones, soft gold details, and natural green accents.</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-spr-sand flex items-center justify-center text-spr-green-forest shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-spr-green-forest" />
                  </div>
                  <p><strong>Care for Girivalam Devotees:</strong> Extended dining hours during Pournami (Full Moon) and specially designed easy-to-digest yatri energy meals.</p>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-spr-green-forest hover:text-spr-green-dark"
                >
                  <span>Read Our Heritage Story</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => setIsTableModalOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-spr-sand hover:bg-spr-cream text-spr-green-forest border border-spr-gold/40"
                >
                  Reserve Table / QR View
                </button>
              </div>
            </div>

            {/* Imagery Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-3 sm:space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
                    alt="Steaming Hot Podi Idlis"
                    className="rounded-2xl shadow-md object-cover h-44 sm:h-56 w-full border border-spr-sand"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
                    alt="Degree Filter Coffee"
                    className="rounded-2xl shadow-md object-cover h-36 sm:h-44 w-full border border-spr-sand"
                  />
                </div>

                <div className="space-y-3 sm:space-y-4 pt-6">
                  <img
                    src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
                    alt="Maharaja Royal Thali"
                    className="rounded-2xl shadow-md object-cover h-36 sm:h-44 w-full border border-spr-sand"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
                    alt="Royal Ambience Seating"
                    className="rounded-2xl shadow-md object-cover h-44 sm:h-56 w-full border border-spr-sand"
                  />
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-royal-lg border border-spr-gold text-center">
                <p className="font-royal text-lg font-bold text-spr-green-dark">100% Sattvic</p>
                <p className="text-[10px] text-stone-500 font-medium">Ghee & Organic Ingredients</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: SIGNATURE FOOD HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-widest text-spr-gold-royal uppercase">
            Culinary Craftsmanship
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
                    <p className="text-xs text-spr-green-forest font-medium">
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
                    <span className="text-[10px] text-stone-400 block">Price</span>
                    <span className="font-royal text-xl font-bold text-stone-900">
                      ₹{dish.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuickViewItem(dish)}
                      className="p-2.5 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors text-xs font-medium"
                      title="View Details"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => {
                        addToCart(dish, 1);
                        openCart();
                      }}
                      className="px-4 py-2.5 rounded-xl bg-spr-green-forest hover:bg-spr-green-dark text-white text-xs font-bold shadow-xs transition-all active-press flex items-center gap-1.5"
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
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-spr-sand hover:bg-spr-cream text-spr-green-forest border border-spr-gold font-bold text-sm shadow-xs transition-all active-press"
          >
            <span>View Complete Restaurant Menu (8+ Categories)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 4: SPR 360° GIRIVALAM & POURNAMI FEATURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-royal-green text-spr-sand p-6 sm:p-10 lg:p-12 shadow-royal-lg">
          {/* Subtle Decorative Star/Moon Background Pattern */}
          <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-white/5 blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spr-gold/20 text-spr-gold text-xs font-bold uppercase tracking-wider border border-spr-gold/30">
                <Moon className="w-3.5 h-3.5" />
                <span>Monthly Girivalam & Temple Devotee Service</span>
              </div>

              <h2 className="font-royal text-2xl sm:text-4xl font-bold text-white leading-tight">
                Pournami Full-Moon Feasts & Yatri Energy Packs
              </h2>

              <p className="text-xs sm:text-sm text-spr-sand/80 max-w-2xl leading-relaxed">
                Circumambulating the sacred 14 km path around Mount Arunachala requires pure nourishment. Sri Padmavati prepares dedicated Girivalam Meal Boxes with temple tamarind rice, pepper milagu pongal, soothing curd rice, and cooling herbal water in eco-friendly packing.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <p className="font-bold text-spr-gold">⚡ Pre-Packaged & Fresh</p>
                  <p className="text-[11px] text-spr-sand/70">Pick up in 2 mins or delivered to your car/hotel</p>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                  <p className="font-bold text-spr-gold">🌿 100% Sattvic Vrat Food</p>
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
                  className="px-6 py-3 rounded-xl bg-spr-sand hover:bg-spr-cream text-spr-green-forest font-bold text-xs shadow-md transition-all active-press"
                >
                  View Girivalam Specials & Schedule
                </Link>

                <Link
                  to="/order"
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs transition-all active-press"
                >
                  Pre-order Yatri Pack on WhatsApp
                </Link>
              </div>
            </div>

            {/* Quick Promo Card */}
            <div className="lg:col-span-4 bg-white text-stone-800 p-5 rounded-2xl shadow-xl border border-spr-gold/40 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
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
                className="w-full py-2.5 rounded-xl bg-spr-green-forest hover:bg-spr-green-dark text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active-press"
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
            <span className="text-xs font-bold tracking-widest text-spr-gold-royal uppercase">
              Pilgrim & Diner Testimonials
            </span>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-stone-900">
              Loved by Devotees & Travelers
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-spr-gold/40 shadow-xs">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="text-xs">
              <span className="font-bold text-stone-900">4.8 / 5.0</span>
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
                  className="w-10 h-10 rounded-full object-cover border border-spr-sand"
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
        <div className="bg-spr-sand/50 rounded-3xl p-6 sm:p-10 border border-spr-gold/40 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-spr-gold-royal uppercase">
                Visit Us in Thiruvannamalai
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
            <div className="relative rounded-2xl overflow-hidden border border-spr-gold/40 shadow-md h-64 sm:h-80 bg-stone-200">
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
