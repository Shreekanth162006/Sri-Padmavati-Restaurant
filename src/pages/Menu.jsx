import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Sparkles, 
  Star, 
  Clock, 
  Users, 
  ShoppingBag, 
  Flame, 
  ArrowRight,
  Filter
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { useCart } from '../context/CartContext';
import VegBadge from '../components/VegBadge';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'jain' | 'bestseller' | 'chef'
  const { addToCart, setQuickViewItem, openCart } = useCart();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Filter tag
      if (activeFilter === 'jain' && !item.isJain) return false;
      if (activeFilter === 'bestseller' && !item.isBestseller) return false;
      if (activeFilter === 'chef' && !item.isChefSpecial) return false;

      // Search
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesTamil = item.tamilName ? item.tamilName.includes(q) : false;
        const matchesDesc = item.description.toLowerCase().includes(q);
        if (!matchesName && !matchesTamil && !matchesDesc) return false;
      }
      return true;
    });
  }, [selectedCategory, activeFilter, searchQuery]);

  return (
    <div className="space-y-10 sm:space-y-12 pb-20 pt-6">
      
      {/* Menu Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spr-sand border border-spr-gold text-xs font-semibold text-spr-green-forest uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-spr-gold-royal" />
          <span>Royal Culinary Collection</span>
        </div>

        <h1 className="font-royal text-3xl sm:text-5xl font-extrabold text-stone-900">
          Our Pure Vegetarian Menu
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Crafted with pure country cow ghee, cold-pressed sesame oil, and authentic Tamil Nadu spices.
        </p>

        {/* Dedicated Order CTA button to satisfy document requirement */}
        <div className="pt-2">
          <Link
            to="/order"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-spr-green-forest text-white text-xs font-bold shadow-md hover:bg-spr-green-dark transition-all active-press"
          >
            <ShoppingBag className="w-4 h-4 text-spr-sand" />
            <span>Switch to Dedicated Ordering Mode (/order)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search dishes by name, spice or Tamil description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 rounded-2xl border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-spr-green-forest"
              />
            </div>

            {/* Quick Dietary Filters */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full md:w-auto">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'all'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                All Items
              </button>
              <button
                onClick={() => setActiveFilter('bestseller')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'bestseller'
                    ? 'bg-amber-400 text-stone-900 font-bold'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                ⭐ Bestsellers
              </button>
              <button
                onClick={() => setActiveFilter('chef')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'chef'
                    ? 'bg-spr-sand text-spr-green-forest border border-spr-gold font-bold'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                👑 Chef Specials
              </button>
              <button
                onClick={() => setActiveFilter('jain')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'jain'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                🌱 Jain Friendly
              </button>
            </div>
          </div>

          {/* Horizontal Category Pill Tabs */}
          <div className="pt-2 border-t border-stone-100 overflow-x-auto no-scrollbar flex items-center gap-2">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-spr-green-forest text-white shadow-xs'
                    : 'bg-spr-sand/50 text-stone-700 hover:bg-spr-sand border border-spr-gold/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Menu Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-app-card hover:shadow-royal transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image & Badges */}
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <VegBadge isJain={dish.isJain} />
                  {dish.isBestseller && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-stone-900 shadow-xs">
                      Bestseller
                    </span>
                  )}
                  {dish.isChefSpecial && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-spr-sand text-spr-green-forest border border-spr-gold">
                      Royal Special
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-xl text-xs font-bold text-stone-800 shadow-xs flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{dish.rating}</span>
                </div>
              </div>

              {/* Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h3 className="font-royal text-lg font-bold text-stone-900 group-hover:text-spr-green-forest transition-colors">
                    {dish.name}
                  </h3>

                  {dish.tamilName && (
                    <p className="text-xs text-spr-green-forest font-medium">
                      {dish.tamilName}
                    </p>
                  )}

                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                {/* Badges metadata */}
                <div className="flex items-center gap-3 text-[11px] text-stone-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-stone-400" />
                    {dish.prepTime}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-stone-400" />
                    {dish.serves}
                  </span>
                  <span>•</span>
                  <span className="capitalize text-amber-700 font-medium">
                    {dish.spiceLevel} spice
                  </span>
                </div>

                {/* Price & Add Action */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="font-royal text-xl font-bold text-stone-900">
                      ₹{dish.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuickViewItem(dish)}
                      className="text-xs text-stone-500 hover:text-stone-900 underline px-2 py-1"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => {
                        addToCart(dish, 1);
                        openCart();
                      }}
                      className="px-4 py-2 bg-spr-green-forest hover:bg-spr-green-dark text-white rounded-xl text-xs font-bold shadow-xs transition-all active-press flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Plate</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
