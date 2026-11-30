import React, { useState } from 'react';
import { MessageCircle, X, Send, Leaf } from 'lucide-react';
import { WHATSAPP_PHONE } from '../context/CartContext';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const sendWhatsAppMsg = (preset) => {
    const text =
      preset ||
      customMsg ||
      'Vanakkam! I would like to inquire about table booking / food ordering at Sri Padmavati Restaurant.';
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
    setCustomMsg('');
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 bg-[#ffffff] rounded-2xl shadow-royal-lg border border-[#650709]/15 overflow-hidden animate-fade-in text-[#151815]">
          {/* Header */}
          <div className="bg-[#3d0406] text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-full bg-[#650709] border border-[#c69b52]/50 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-[#f7eaea]" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#3d0406]" />
              </div>
              <div>
                <h4 className="font-royal text-sm font-semibold text-white">Sri Padmavati Restaurant Concierge</h4>
                <p className="text-[10px] text-[#f0d9d9]">Replies quickly via WhatsApp</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#f0d9d9] hover:text-white rounded-lg hover:bg-white/10"
              aria-label="Close concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-3.5 bg-[#ffffff]/60 text-xs space-y-2.5">
            <div className="bg-[#ffffff] p-2.5 rounded-xl border border-[#650709]/10 text-[#686a63]">
              <p className="font-semibold text-[#650709] mb-1">Vanakkam & Welcome!</p>
              <p>How can our hospitality team assist you today in Thiruvannamalai?</p>
            </div>

            <div className="pt-1 flex flex-col gap-1.5">
              <button
                onClick={() => sendWhatsAppMsg('🙏 Vanakkam! I want to order food for takeaway/delivery.')}
                className="text-left px-3 py-2 rounded-xl bg-[#ffffff] hover:bg-[#f7eaea]/50 border border-[#650709]/10 text-[11px] font-medium text-[#151815] transition-colors"
              >
                Order Food for Takeaway / Delivery
              </button>
              <button
                onClick={() => sendWhatsAppMsg('🙏 Vanakkam! I want to reserve a table for family dining.')}
                className="text-left px-3 py-2 rounded-xl bg-[#ffffff] hover:bg-[#f7eaea]/50 border border-[#650709]/10 text-[11px] font-medium text-[#151815] transition-colors"
              >
                Table Reservation Inquiry
              </button>
              <button
                onClick={() => sendWhatsAppMsg('🙏 Vanakkam! I want to pre-order Girivalam / Pournami Prasadam Packs.')}
                className="text-left px-3 py-2 rounded-xl bg-[#ffffff] hover:bg-[#f7eaea]/50 border border-[#650709]/10 text-[11px] font-medium text-[#151815] transition-colors"
              >
                Girivalam Special Meal Pack Pre-order
              </button>
            </div>
          </div>

          {/* Custom Input */}
          <div className="p-2.5 bg-[#ffffff] border-t border-[#650709]/10 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendWhatsAppMsg()}
              className="flex-1 text-xs px-3 py-2 bg-[#ffffff] rounded-full border border-[#650709]/15 focus:outline-none focus:border-[#650709]"
            />
            <button
              onClick={() => sendWhatsAppMsg()}
              className="p-2 bg-[#650709] text-white rounded-full hover:bg-[#3d0406] transition-colors"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#650709] hover:bg-[#3d0406] text-white shadow-royal-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
      >
        <MessageCircle className="w-4 h-4 text-[#f7eaea]" />
        <span className="hidden sm:inline-block text-xs font-semibold tracking-wide">
          WhatsApp Order
        </span>
      </button>
    </div>
  );
}
