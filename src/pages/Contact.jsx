import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Compass,
  ExternalLink
} from 'lucide-react';
import { WHATSAPP_PHONE } from '../context/CartContext';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Dining Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const msg = `*🙏 SRI PADMAVATI RESTAURANT - CONTACT INQUIRY*\n` +
      `==============================\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `✉️ *Email:* ${formData.email || 'N/A'}\n` +
      `📌 *Subject:* ${formData.subject}\n` +
      `💬 *Message:* ${formData.message}\n` +
      `==============================`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-6">
      
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spr-sand border border-spr-gold text-xs font-semibold text-spr-green-forest uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-spr-gold-royal" />
          <span>Warm Hospitality</span>
        </div>

        <h1 className="font-royal text-3xl sm:text-5xl font-extrabold text-stone-900">
          Contact Sri Padmavati
        </h1>

        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          We are located directly adjacent to Arunachaleswara Temple in Thiruvannamalai. Reach us by phone, WhatsApp, or visit us in person.
        </p>
      </section>

      {/* 4 Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <a
            href="tel:+919443215678"
            className="bg-white p-5 rounded-3xl border border-stone-200 shadow-app-card hover:shadow-royal transition-all space-y-2 block"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-stone-900">Call Us Directly</h4>
            <p className="text-xs text-stone-500 font-semibold">+91 94432 15678</p>
            <p className="text-[11px] text-emerald-600 font-medium">Click to call immediately</p>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_PHONE}`}
            target="_blank"
            rel="noreferrer"
            className="bg-white p-5 rounded-3xl border border-stone-200 shadow-app-card hover:shadow-royal transition-all space-y-2 block"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-stone-900">WhatsApp Hotline</h4>
            <p className="text-xs text-stone-500 font-semibold">+91 94432 15678</p>
            <p className="text-[11px] text-emerald-600 font-medium">Fast 2-minute response</p>
          </a>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-app-card space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-stone-900">Dining Timings</h4>
            <p className="text-xs text-stone-600 font-semibold">6:30 AM – 10:30 PM</p>
            <p className="text-[11px] text-stone-400">Open all 7 days of the week</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-app-card space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-stone-900">Temple Proximity</h4>
            <p className="text-xs text-stone-600 font-semibold">350m to Raja Gopuram</p>
            <p className="text-[11px] text-stone-400">East Car Street, Thiruvannamalai</p>
          </div>

        </div>
      </section>

      {/* Form & Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inquiry Form (lg:col-span-6) */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-spr-gold/40 shadow-royal">
            <h3 className="font-royal text-2xl font-bold text-stone-900 mb-1">
              Send an Inquiry or Message
            </h3>
            <p className="text-xs text-stone-500 mb-6">
              Our restaurant management team is happy to answer questions regarding banquet bookings, Girivalam bus packs, or special sattvic requests.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h4 className="font-royal text-xl font-bold text-stone-900">Message Forwarded to WhatsApp!</h4>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Thank you! Our front desk team will attend to your request promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-spr-sand text-spr-green-forest rounded-xl text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Balasubramanian"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Mobile / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98401 23456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                  >
                    <option value="General Dining Inquiry">General Dining Inquiry</option>
                    <option value="Girivalam Yatri Pack Bulk Order">Girivalam Yatri Pack Bulk Order</option>
                    <option value="Family / Tour Group Table Reservation">Family / Tour Group Table Reservation</option>
                    <option value="Catering / Event Inquiry">Catering / Event Inquiry</option>
                    <option value="Guest Feedback / Compliments">Guest Feedback / Compliments</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us how we can assist you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-spr-green-forest hover:bg-spr-green-dark text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via WhatsApp Concierge</span>
                </button>
              </form>
            )}
          </div>

          {/* Location Details & Live Map (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-spr-sand/50 rounded-3xl p-6 border border-spr-gold/40 shadow-xs space-y-3 text-xs text-stone-700">
              <h4 className="font-royal text-lg font-bold text-stone-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-spr-green-forest" />
                <span>Directions & Guide</span>
              </h4>

              <p className="leading-relaxed">
                <strong>Address:</strong> Sri Padmavati Restaurant, East Car Street / Chengam Road, Opposite Sacred Tank, Near Sri Arunachaleswarar Temple, Thiruvannamalai, Tamil Nadu 606601.
              </p>

              <div className="pt-1 space-y-1.5 text-stone-600">
                <p>• <strong>From Temple Raja Gopuram:</strong> 4 mins walking distance eastward.</p>
                <p>• <strong>From Ramana Ashram:</strong> 5 mins by auto-rickshaw or car (1.8 km).</p>
                <p>• <strong>From Thiruvannamalai Railway Station:</strong> 2.2 km (7 mins).</p>
                <p>• <strong>Parking:</strong> Dedicated spacious parking for cars and two-wheelers.</p>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Arunachaleswarar+Temple+Thiruvannamalai"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-spr-green-forest hover:underline"
                >
                  <span>Open in Google Maps Application</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-3xl overflow-hidden border border-spr-gold/40 shadow-md h-80 bg-stone-200">
              <iframe
                title="Sri Padmavati Restaurant Location Map"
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
