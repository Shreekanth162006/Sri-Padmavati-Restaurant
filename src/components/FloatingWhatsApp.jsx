import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { WHATSAPP_PHONE } from '../context/CartContext';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const sendWhatsAppMsg = (preset) => {
    const text = preset || customMsg || 'Vanakkam! I would like to inquire about table booking / food ordering at Sri Padmavati Restaurant.';
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
    setCustomMsg('');
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
      {/* Quick Chat Popup Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-royal-lg border border-spr-gold/40 overflow-hidden animate-fade-in text-stone-800">
          {/* Header */}
          <div className="bg-spr-green-forest text-spr-sand p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-spr-sand/20 flex items-center justify-center text-spr-gold font-bold">
                  SPR
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-spr-green-forest"></div>
              </div>
              <div>
                <h4 className="font-royal text-sm font-bold text-white">Sri Padmavati Concierge</h4>
                <p className="text-[10px] text-spr-sand/80">Typically replies in under 2 mins</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 text-spr-sand/80 hover:text-white rounded-lg hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-3.5 bg-spr-sand/20 text-xs space-y-2.5">
            <div className="bg-white p-2.5 rounded-xl rounded-tl-none border border-stone-100 shadow-xs text-stone-700">
              <p className="font-medium text-spr-green-forest mb-1">🙏 Vanakkam & Welcome to SPR!</p>
              <p>How can our royal hospitality team assist you today in Thiruvannamalai?</p>
            </div>

            <div className="pt-1 flex flex-col gap-1.5">
              <button
                onClick={() => sendWhatsAppMsg('🙏 Vanakkam! I want to order food for takeaway/delivery.')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white hover:bg-spr-sand/60 border border-spr-gold/30 text-[11px] font-medium text-stone-700 transition-colors"
              >
                🍛 Order Food for Takeaway / Delivery
              </button>
              <button
                onClick={() => sendWhatsAppMsg('🙏 Vanakkam! I want to reserve a table for family dining.')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white hover:bg-spr-sand/60 border border-spr-gold/30 text-[11px] font-medium text-stone-700 transition-colors"
              >
                🪑 Table Reservation Inquiry
              </button>
              <button
                onClick={() => sendWhatsAppMsg('🙏 Vanakkam! I want to pre-order Girivalam / Pournami Prasadam Packs.')}
                className="text-left px-2.5 py-1.5 rounded-lg bg-white hover:bg-spr-sand/60 border border-spr-gold/30 text-[11px] font-medium text-stone-700 transition-colors"
              >
                🌕 Girivalam Special Meal Pack Pre-order
              </button>
            </div>
          </div>

          {/* Custom Input */}
          <div className="p-2.5 bg-white border-t border-stone-100 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendWhatsAppMsg()}
              className="flex-1 text-xs px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
            />
            <button
              onClick={() => sendWhatsAppMsg()}
              className="p-2 bg-spr-green-forest text-white rounded-xl hover:bg-spr-green-dark transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 px-3.5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-royal-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group active:scale-95"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping"></span>
        </div>
        <span className="hidden sm:inline-block text-xs font-bold tracking-wide">
          WhatsApp Order & Help
        </span>
      </button>
    </div>
  );
}
