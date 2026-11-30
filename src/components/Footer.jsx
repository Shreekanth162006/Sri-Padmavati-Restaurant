import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';
import { BrandLogo } from './Navbar';
import { MAP_DIRECTIONS_URL } from '../data/location';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <div id="contact">
      <section className="contact-section">
        <div>
          <BrandLogo light />
          <p className="contact-tagline">Serving Taste, Tradition &amp; Trust</p>
        </div>

        <div className="contact-detail">
          <MapPin size={18} className="shrink-0 mt-0.5 text-[#c69b52]" />
          <span>
            <small>VISIT US</small>
            Ground Floor, @SREYA PALACE, 21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601
          </span>
        </div>

        <div className="contact-detail">
          <Phone size={18} className="shrink-0 mt-0.5 text-[#c69b52]" />
          <span>
            <small>BOOK ORDERS</small>
            <a href="tel:+917550255256" className="hover:text-[#c69b52] transition-colors block">
              +91 7550 255 256
            </a>
            <a href="tel:+917200088007" className="text-[11px] text-[#f0d9d9] hover:text-[#c69b52] transition-colors block mt-1">
              Sreya Palace: 72 000 88 007
            </a>
          </span>
        </div>

        <div className="contact-detail">
          <Clock size={18} className="shrink-0 mt-0.5 text-[#c69b52]" />
          <span>
            <small>TIMINGS</small>
            7:30 AM – 10:30 AM · 12 PM – 3 PM · 6 PM – 10 PM
          </span>
        </div>

        <a
          className="contact-link"
          href={MAP_DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
          data-testid="maps-link"
        >
          Open map <ArrowRight size={16} />
        </a>

        <button
          className="outline-btn contact-order"
          data-testid="contact-order-button"
          onClick={() => navigate('/order')}
        >
          Order Online
        </button>
      </section>

      <footer className="spr-footer">
        <span>
          © Copyrights Sri Padmavati Restaurant Developed by{' '}
          <a
            href="https://poriyalan.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f7eaea] hover:text-white underline decoration-[#c69b52]/60 underline-offset-2 transition-colors"
          >
            Poriyalan infinite solutions
          </a>
          .
        </span>
        <span className="flex flex-wrap gap-4 text-[#f0d9d9]">
          <Link to="/menu" className="hover:text-white transition-colors">Menu</Link>
          <Link to="/girivalam" className="hover:text-white transition-colors">Girivalam</Link>
          <Link to="/about" className="hover:text-white transition-colors">Our Story</Link>
          <Link to="/reviews" className="hover:text-white transition-colors">Reviews</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
        </span>
        <span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>{' '}
          Follow the table
        </span>
      </footer>
    </div>
  );
}
