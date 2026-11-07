import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import TableReservationModal from './components/TableReservationModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Order from './pages/Order';
import GirivalamSpecials from './pages/GirivalamSpecials';
import Reviews from './pages/Reviews';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Scroll to top on every route transition
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="flex flex-col min-h-screen relative font-sans selection:bg-spr-gold selection:text-spr-green-forest">
      <ScrollToTop />
      
      {/* Navigation Header */}
      <Navbar />

      {/* Main Page Body */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/order" element={<Order />} />
          <Route path="/girivalam" element={<GirivalamSpecials />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile App Bottom Tab Bar (App-like feel for mobile) */}
      <MobileBottomNav />

      {/* Floating Concierge & Order Hotlines */}
      <FloatingWhatsApp />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <QuickViewModal />
      <TableReservationModal />
      <OrderSuccessModal />
    </div>
  );
}
