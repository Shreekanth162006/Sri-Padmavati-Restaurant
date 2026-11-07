import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Sparkles, 
  Heart, 
  ExternalLink,
  ShieldCheck,
  Compass
} from 'lucide-react';
import VegBadge from './VegBadge';

export default function Footer() {
  return (
    <footer className="bg-[#1C2820] text-spr-sand/90 pt-16 pb-24 lg:pb-12 border-t-4 border-spr-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Brand & Heritage Pitch */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-spr-sand text-spr-green-dark border-2 border-spr-gold flex items-center justify-center font-royal text-2xl font-bold shadow-md">
                SP
              </div>
              <div>
                <h3 className="font-royal text-xl font-bold text-white tracking-wide">
                  Sri Padmavati
                </h3>
                <p className="text-[11px] text-spr-gold tracking-widest uppercase">
                  Royal Vegetarian Dining
                </p>
              </div>
            </div>

            <p className="text-xs text-spr-sand/70 leading-relaxed">
              Inspired by the sacred spiritual heritage of Thiruvannamalai and Arunachaleswara Temple. We serve authentic South Indian tiffin, royal maharaja thalis, and pure sattvic delicacies prepared with certified country cow ghee.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-spr-gold/30 flex items-center gap-2 text-xs">
                <VegBadge />
                <span className="font-semibold text-white text-[11px]">100% Pure Vegetarian</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-royal text-base font-bold text-white tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-4 bg-spr-gold rounded-full"></span>
              <span>Quick Navigation</span>
            </h4>
            <ul className="space-y-2 text-xs text-spr-sand/80">
              <li>
                <Link to="/" className="hover:text-spr-gold transition-colors flex items-center gap-1.5">
                  <span>› Home & Welcome</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-spr-gold transition-colors flex items-center gap-1.5">
                  <span>› About SPR Heritage</span>
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-spr-gold transition-colors flex items-center gap-1.5">
                  <span>› Vegetarian Food Menu</span>
                </Link>
              </li>
              <li>
                <Link to="/order" className="text-amber-300 font-semibold hover:text-amber-200 transition-colors flex items-center gap-1.5">
                  <span>› Order Online (/order)</span>
                  <span className="px-1.5 py-0.2 rounded bg-amber-400 text-stone-900 text-[9px] uppercase font-bold">Fast</span>
                </Link>
              </li>
              <li>
                <Link to="/girivalam" className="hover:text-spr-gold transition-colors flex items-center gap-1.5">
                  <span>› Girivalam & Pournami Specials</span>
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-spr-gold transition-colors flex items-center gap-1.5">
                  <span>› Customer Reviews & Ratings</span>
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-spr-gold transition-colors flex items-center gap-1.5">
                  <span>› Photo Gallery</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Temple Proximity */}
          <div className="space-y-3">
            <h4 className="font-royal text-base font-bold text-white tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-4 bg-spr-gold rounded-full"></span>
              <span>Temple Proximity</span>
            </h4>
            
            <div className="space-y-2.5 text-xs text-spr-sand/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-spr-gold shrink-0 mt-0.5" />
                <p>
                  Near East Gopuram & Car Street, Arunachaleswara Temple Road, Thiruvannamalai, Tamil Nadu 606601
                </p>
              </div>

              <div className="bg-white/5 p-2.5 rounded-xl border border-white/10 text-[11px] space-y-1">
                <p className="text-spr-gold font-semibold flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Girivalam Distance Guide:</span>
                </p>
                <p>• 350m from Raja Gopuram (East Gate)</p>
                <p>• 1.8km from Sri Ramana Ashram</p>
                <p>• Ample 4-wheeler & 2-wheeler parking</p>
              </div>

              <a
                href="https://maps.google.com/?q=Arunachaleswarar+Temple+Thiruvannamalai"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-spr-gold hover:underline text-xs font-semibold"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Timings & WhatsApp Helpline */}
          <div className="space-y-3">
            <h4 className="font-royal text-base font-bold text-white tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-4 bg-spr-gold rounded-full"></span>
              <span>Timings & Orders</span>
            </h4>

            <div className="space-y-2 text-xs text-spr-sand/80">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-spr-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Open All 7 Days</p>
                  <p>Morning 6:30 AM – Night 10:30 PM</p>
                  <p className="text-[11px] text-spr-gold">Extended hours during Pournami & Karthigai Deepam</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-1.5">
                <a
                  href="tel:+919443215678"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-spr-gold" />
                  <span>+91 94432 15678</span>
                </a>

                <a
                  href="mailto:dining@sripadmavatirestaurant.com"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-spr-sand/90 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-spr-gold" />
                  <span>dining@sripadmavatirestaurant.com</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-spr-sand/60 gap-4">
          <p>
            © {new Date().getFullYear()} Sri Padmavati Restaurant (SPR). All Rights Reserved. Thiruvannamalai, Tamil Nadu.
          </p>

          <div className="flex items-center gap-4 text-[11px]">
            <span>100% Sattvic & Pure Veg</span>
            <span>•</span>
            <span>FSSAI Certified Kitchen</span>
            <span>•</span>
            <span>WhatsApp Direct Dining</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
