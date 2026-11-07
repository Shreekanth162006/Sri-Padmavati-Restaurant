import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Flame,
  Leaf,
  Users,
  Compass
} from 'lucide-react';
import VegBadge from '../components/VegBadge';

export default function About() {
  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      
      {/* Hero Banner */}
      <section className="relative bg-spr-sand/40 py-16 sm:py-24 border-b border-emerald-500/30">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-400 text-xs font-extrabold text-emerald-900 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Our Sacred Heritage</span>
          </div>

          <h1 className="font-royal text-3xl sm:text-5xl font-extrabold text-stone-900">
            The Story of Sri Padmavati
          </h1>

          <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Born at the footsteps of Mount Arunachala in Thiruvannamalai, we unite the sanctity of temple prasadam with the refined elegance of a royal vegetarian dining court.
          </p>
        </div>
      </section>

      {/* Origin Story with Temple Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
              Rooted in Arunachala
            </span>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-stone-900 leading-snug">
              A Dining Sanctuary in the Spiritual Capital
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed font-medium">
              Thiruvannamalai has for centuries welcomed seekers, saints, and devotees from every corner of India and the world. When circumambulating Mount Arunachala (Girivalam) or taking darshan at the ancient Arunachaleswara Temple, pure, nourishing food is essential.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed font-medium">
              Sri Padmavati Restaurant (SPR) was created to bridge a vital need: a pristine, light-themed, air-conditioned royal dining experience where hospitality is treated as divine service (Atithi Devo Bhava).
            </p>
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-300 text-xs text-stone-700 italic space-y-1">
              <p className="font-bold text-emerald-950">"Food prepared with pure intention nurtures both body and spirit."</p>
              <p className="text-[11px] text-emerald-800 font-semibold">— Founder's Culinary Philosophy</p>
            </div>
          </div>

          <div className="relative">
            <img
              src="/temple.jpg"
              alt="Sri Arunachaleswara Temple Thiruvannamalai"
              className="rounded-3xl shadow-royal-lg object-cover w-full h-80 sm:h-96 border-2 border-emerald-500/40"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border-2 border-emerald-400 max-w-xs">
              <p className="font-royal text-base font-bold text-spr-green-dark">Arunachaleswara Temple</p>
              <p className="text-[11px] text-stone-500">Only 350m from East Raja Gopuram, Thiruvannamalai.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4 Pillars of SPR Quality */}
      <section className="bg-white py-14 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
              Uncompromising Standards
            </span>
            <h2 className="font-royal text-3xl font-bold text-stone-900">
              Our 4 Pillars of Pure Vegetarian Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-spr-sand/30 border border-emerald-300 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Award className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="font-royal text-lg font-bold text-stone-900">100% Pure Cow Ghee</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Zero palm oil or adulteration. Our dosas, sweets, and podi idlis are cooked exclusively with certified pure country cow ghee.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-spr-sand/30 border border-emerald-300 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="font-royal text-lg font-bold text-stone-900">Sattvic & Farm Fresh</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Fresh organic produce sourced directly from farmers around Thiruvannamalai. Dedicated no-onion, no-garlic Jain menus prepared with reverence.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-spr-sand/30 border border-emerald-300 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-sky-700" />
              </div>
              <h3 className="font-royal text-lg font-bold text-stone-900">Hospital-Grade Hygiene</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Stainless-steel kitchen infrastructure, RO-purified cooking water, automated dish sterilizers, and transparent food safety standards.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-spr-sand/30 border border-emerald-300 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-spr-green-forest flex items-center justify-center">
                <Heart className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="font-royal text-lg font-bold text-stone-900">Royal Warmth</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Courteous, attentive service in a serene environment. Whether you are in pilgrim robes or dining with family, you are treated like royalty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Kitchen & Hospitality Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C2820] text-spr-sand rounded-3xl p-8 sm:p-12 border-2 border-emerald-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                Inside Sri Padmavati Kitchens
              </span>
              <h2 className="font-royal text-3xl font-bold text-white">
                Freshly Ground Daily, Never Pre-Packaged
              </h2>
              <p className="text-xs sm:text-sm text-spr-sand/90 leading-relaxed">
                We believe the true soul of South Indian cuisine lies in the grinding stone. Every morning at 4:30 AM, our chefs grind fresh coconut chutneys, roasted coriander sambar pastes, and slow-fermented dosa batters to deliver crispness without artificial soda.
              </p>
              
              <div className="space-y-2 pt-2 text-xs text-spr-sand/90">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Cold-pressed gingelly oil for authentic temple tamarind rice (Puliyodarai)</span>
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Fresh daily farm milk for frothy, authentic degree filter coffee</span>
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Banana-leaf dine-in service available for traditional feasts</span>
                </p>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <Link
                  to="/order"
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-stone-950 rounded-xl font-extrabold text-xs shadow-md transition-all"
                >
                  Taste the Difference - Order Now
                </Link>
                <Link
                  to="/gallery"
                  className="px-5 py-3 border border-white/20 text-white hover:bg-white/10 rounded-xl text-xs font-semibold transition-all"
                >
                  View Restaurant Gallery
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80"
                alt="Kitchen hygiene"
                className="rounded-2xl h-44 sm:h-52 w-full object-cover border border-white/10"
              />
              <img
                src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80"
                alt="Dosa preparation"
                className="rounded-2xl h-44 sm:h-52 w-full object-cover border border-white/10"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
