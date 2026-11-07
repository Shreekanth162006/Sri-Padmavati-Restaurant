import React, { useState } from 'react';
import { X, Star, Clock, Users, Plus, Minus, Check, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import VegBadge from './VegBadge';

export default function QuickViewModal() {
  const { quickViewItem, setQuickViewItem, addToCart, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [specialNote, setSpecialNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!quickViewItem) return null;

  const handleAdd = () => {
    addToCart(quickViewItem, qty, specialNote);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuickViewItem(null);
      openCart();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={() => setQuickViewItem(null)}
      />

      <div className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-spr-gold/40 z-10 animate-fade-in">
        {/* Close Button */}
        <button
          onClick={() => setQuickViewItem(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-stone-700 shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Banner */}
        <div className="relative h-60 w-full overflow-hidden bg-stone-100">
          <img
            src={quickViewItem.image}
            alt={quickViewItem.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <VegBadge isJain={quickViewItem.isJain} />
              {quickViewItem.isChefSpecial && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-spr-gold text-spr-green-dark">
                  Chef Signature
                </span>
              )}
            </div>
            <h3 className="font-royal text-xl sm:text-2xl font-bold">
              {quickViewItem.name}
            </h3>
            {quickViewItem.tamilName && (
              <p className="text-xs text-amber-200/90 font-medium">
                {quickViewItem.tamilName}
              </p>
            )}
          </div>
        </div>

        {/* Body Details */}
        <div className="p-5 sm:p-6 space-y-4 text-stone-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-royal text-2xl font-bold text-spr-green-forest">
                ₹{quickViewItem.price}
              </span>
              <span className="text-xs text-stone-400">inclusive of all taxes</span>
            </div>

            <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-1 rounded-lg border border-amber-200 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{quickViewItem.rating}</span>
              <span className="text-stone-400">({quickViewItem.reviewsCount})</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {quickViewItem.description}
          </p>

          <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100 text-center text-xs">
            <div className="bg-stone-50 p-2 rounded-xl">
              <span className="text-stone-400 block text-[10px]">Preparation</span>
              <span className="font-semibold text-stone-800 flex items-center justify-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-spr-green-forest" />
                {quickViewItem.prepTime}
              </span>
            </div>

            <div className="bg-stone-50 p-2 rounded-xl">
              <span className="text-stone-400 block text-[10px]">Portion</span>
              <span className="font-semibold text-stone-800 flex items-center justify-center gap-1 mt-0.5">
                <Users className="w-3 h-3 text-spr-green-forest" />
                {quickViewItem.serves}
              </span>
            </div>

            <div className="bg-stone-50 p-2 rounded-xl">
              <span className="text-stone-400 block text-[10px]">Spice Meter</span>
              <span className="font-semibold capitalize text-stone-800 flex items-center justify-center gap-1 mt-0.5">
                <Flame className="w-3 h-3 text-amber-500" />
                {quickViewItem.spiceLevel}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 mb-1">
              Customization / Cooking Note (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Extra crispy, less oil, separate chutney"
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-spr-green-forest"
            />
          </div>

          {/* Action Row */}
          <div className="pt-2 flex items-center gap-3">
            <div className="flex items-center gap-2 bg-stone-100 p-1 rounded-xl">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-stone-600 shadow-xs"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-xs font-bold text-stone-900">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="w-8 h-8 rounded-lg bg-spr-green-forest text-white flex items-center justify-center shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                added 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-spr-green-forest hover:bg-spr-green-dark text-white shadow-md'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Plate!</span>
                </>
              ) : (
                <>
                  <span>Add to Order • ₹{quickViewItem.price * qty}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
