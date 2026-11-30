import React, { useEffect } from 'react';
import { CheckCircle2, MessageCircle, Phone, ArrowRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart, WHATSAPP_PHONE } from '../context/CartContext';

export default function OrderSuccessModal() {
  const { orderSuccessModal, setOrderSuccessModal, lastOrderData } = useCart();

  useEffect(() => {
    if (orderSuccessModal) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#405B45', '#D8C6A0', '#C5A059', '#759477'],
        });
      } catch (e) {
        // Fallback gracefully
      }
    }
  }, [orderSuccessModal]);

  if (!orderSuccessModal || !lastOrderData) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={() => setOrderSuccessModal(false)}
      />

      <div className="relative bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-spr-gold/40 z-10 animate-fade-in text-stone-800">
        <div className="p-6 text-center space-y-4">
          <button
            onClick={() => setOrderSuccessModal(false)}
            className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-stone-700"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-full bg-[#f7eaea] text-[#650709] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#7a5620] bg-[#f3ebd8] px-2.5 py-1 rounded-full border border-[#c69b52]/35">
              WhatsApp Order Dispatched
            </span>
            <h3 className="font-royal text-2xl font-bold text-stone-900 mt-2">
              Vanakkam! Order Sent
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Your order summary has been transferred to Sri Padmavati Restaurant's WhatsApp line.
            </p>
          </div>

          {/* Quick Summary Card */}
          <div className="bg-[#ffffff] p-4 rounded-2xl border border-[#650709]/12 text-left text-xs space-y-2">
            <div className="flex justify-between font-bold text-stone-800 pb-1.5 border-b border-[#650709]/10">
              <span>{lastOrderData.items.length} items ordered</span>
              <span className="text-spr-green-forest">Total: ₹{lastOrderData.grandTotal}</span>
            </div>
            
            <div className="text-[11px] text-stone-600 space-y-1">
              <p>• Type: <span className="font-semibold capitalize text-stone-800">{lastOrderData.orderType}</span></p>
              <p>• Guest: <span className="font-semibold text-stone-800">{lastOrderData.customerDetails.name}</span></p>
            </div>
          </div>

          <div className="bg-[#f3ebd8]/70 p-3 rounded-xl border border-[#c69b52]/35 text-left text-[11px] text-[#5a4018] leading-relaxed">
            <strong>Next Step:</strong> Simply press <em>"Send"</em> in the WhatsApp conversation window. Our manager will reply with your exact preparation time and live updates!
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-4 bg-[#650709] hover:bg-[#3d0406] text-white rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Re-open WhatsApp Chat</span>
            </a>

            <button
              onClick={() => setOrderSuccessModal(false)}
              className="w-full py-2.5 text-xs font-semibold text-stone-600 hover:text-stone-900"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
