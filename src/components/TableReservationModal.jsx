import React, { useState } from 'react';
import { X, Calendar, Clock, Users, CheckCircle2, QrCode, Phone, Sparkles } from 'lucide-react';
import { useCart, WHATSAPP_PHONE } from '../context/CartContext';

export default function TableReservationModal() {
  const { isTableModalOpen, setIsTableModalOpen } = useCart();
  const [activeTab, setActiveTab] = useState('reserve'); // 'reserve' | 'qr'

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:30 PM',
    guests: '4 Persons',
    occasion: 'Girivalam Visit / Family Darshan',
    specialNotes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isTableModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const msg = `*🙏 SRI PADMAVATI RESTAURANT - TABLE RESERVATION*\n` +
      `==============================\n` +
      `👤 *Guest Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `📅 *Date:* ${formData.date}\n` +
      `⏰ *Time:* ${formData.time}\n` +
      `👥 *Party Size:* ${formData.guests}\n` +
      `✨ *Occasion:* ${formData.occasion}\n` +
      (formData.specialNotes ? `📝 *Notes:* ${formData.specialNotes}\n` : '') +
      `==============================\n` +
      `Kindly reserve a table for our family. Thank you! 🙏`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={() => setIsTableModalOpen(false)}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-spr-gold/40 z-10 animate-fade-in">
        {/* Top Header */}
        <div className="bg-spr-green-forest text-spr-sand p-5 relative">
          <button
            onClick={() => setIsTableModalOpen(false)}
            className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-spr-gold mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Royal Dining Experience</span>
          </div>
          <h3 className="font-royal text-2xl font-bold text-white">
            Table Booking & QR Dine-in
          </h3>
          <p className="text-xs text-spr-sand/80 mt-1">
            Sri Padmavati Restaurant, Thiruvannamalai
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-stone-200 bg-stone-50 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('reserve')}
            className={`flex-1 py-3 text-center transition-all ${
              activeTab === 'reserve'
                ? 'bg-white text-spr-green-forest border-b-2 border-spr-green-forest font-bold'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Book a Table in Advance
          </button>
          <button
            onClick={() => setActiveTab('qr')}
            className={`flex-1 py-3 text-center transition-all ${
              activeTab === 'qr'
                ? 'bg-white text-spr-green-forest border-b-2 border-spr-green-forest font-bold'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Dine-in QR Menu Scan
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6">
          {activeTab === 'reserve' ? (
            isSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h4 className="font-royal text-xl font-bold text-stone-900">
                  Reservation Request Sent!
                </h4>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Your table request has been forwarded to the Sri Padmavati Restaurant front desk. We look forward to serving you a royal meal!
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setIsTableModalOpen(false);
                  }}
                  className="mt-4 px-6 py-2.5 bg-spr-green-forest text-white text-xs font-bold rounded-xl"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98401 23456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Date</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Dining Time</label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    >
                      <option value="7:30 AM (Breakfast)">7:30 AM (Breakfast)</option>
                      <option value="9:00 AM (Breakfast)">9:00 AM (Breakfast)</option>
                      <option value="12:30 PM (Royal Lunch)">12:30 PM (Royal Lunch)</option>
                      <option value="1:30 PM (Royal Lunch)">1:30 PM (Royal Lunch)</option>
                      <option value="7:30 PM (Dinner)">7:30 PM (Dinner)</option>
                      <option value="8:30 PM (Dinner)">8:30 PM (Dinner)</option>
                      <option value="9:30 PM (Girivalam Late Night)">9:30 PM (Girivalam Late Night)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Number of Guests</label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    >
                      <option value="1-2 Persons">1 - 2 Persons</option>
                      <option value="3-5 Persons">3 - 5 Persons</option>
                      <option value="6-10 Persons">6 - 10 Persons (Family)</option>
                      <option value="10+ Large Yatra Group">10+ Devotee / Yatra Group</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Occasion / Visit</label>
                    <input
                      type="text"
                      placeholder="e.g. Arunachaleswara Darshan / Girivalam"
                      value={formData.occasion}
                      onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-600 font-semibold text-xs mb-1">Special Dietary Requests</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Jain food required, elderly family seating, baby chair"
                    value={formData.specialNotes}
                    onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-spr-green-forest hover:bg-spr-green-dark text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Confirm Table via WhatsApp</span>
                  <Phone className="w-3.5 h-3.5" />
                </button>
              </form>
            )
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-32 h-32 mx-auto bg-stone-100 p-3 rounded-2xl border-2 border-dashed border-spr-gold-royal flex items-center justify-center">
                <QrCode className="w-24 h-24 text-spr-green-forest" />
              </div>

              <div>
                <h4 className="font-royal text-lg font-bold text-stone-900">
                  SPR Smart Table QR Ordering
                </h4>
                <p className="text-xs text-stone-600 max-w-xs mx-auto mt-1">
                  When seated at any Sri Padmavati Restaurant table, scan the brass QR code with your mobile camera to view live menu and order directly to your table!
                </p>
              </div>

              <div className="bg-spr-sand/50 p-3 rounded-xl border border-spr-gold/30 text-xs text-stone-700 text-left space-y-1">
                <p className="font-semibold text-spr-green-forest">✨ Hotel / Ashram Guest Room QR Service:</p>
                <p className="text-[11px] text-stone-600">
                  Staying at nearby lodges or Ramana Ashram guest houses? Scan our room QR card to get fresh temple meals delivered right to your door.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
