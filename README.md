# Sri Padmavati Restaurant (SPR) - Royal Vegetarian Dining
### Location: Thiruvannamalai, Tamil Nadu (Near Arunachaleswara Temple)

A modern, responsive, light-themed royal vegetarian restaurant web application built according to the **Sri Padmavati Restaurant Website Development Plan** and optimized for **Mobile Devices (App layout), Tablets, Laptops, Desktops, and All Browsers**.

---

## 🌟 Key Features & Implementation Highlights

### 1. 📱 Dual Layout: Seamless Mobile App & Desktop Web Experience
- **Mobile Experience (App Layout)**:
  - Bottom navigation bar (`Home`, `Menu`, `Order`, `Girivalam`, `Contact`) with interactive badges and pulse indicators.
  - Sticky top brand bar with quick order status.
  - Slide-in bottom sheet / drawer cart.
  - Touch-friendly horizontal category filter pills.
  - PWA Ready (`manifest.json`, mobile meta tags, app icons, standalone launch support).
- **Desktop & Laptop Experience (Web Layout)**:
  - Expansive royal navbar with spiritual notice banner, telephone quick-dial, table booking modal, and cart indicator.
  - Dedicated `/order` route with a **split dual-column layout** (catalog on left, live sticky bill & WhatsApp checkout on right).
  - High-resolution hero section inspired by Arunachaleswara Temple and Mount Arunachala.

### 2. 🎨 Brand Color Palette & Royal Typography (Strictly Light Theme)
- **Beach Sand**: `#F4EBDD`
- **Pure White**: `#FFFFFF`
- **Natural Green**: `#759477`
- **Soft Gold**: `#D8C6A0`
- **Warm Cream**: `#E8E2D5`
- **Forest Green Accent**: `#405B45`
- **Typography**: Royal serif titles (`Playfair Display` & `Cormorant Garamond`) paired with modern, crisp UI font (`Plus Jakarta Sans`).

### 3. 🍛 Dedicated Food Ordering System (`/order`)
- Full categorization: Breakfast & Tiffin, Dosa Craft, Royal Thalis & Rice, North Indian Curries & Tandoor, Starters & Chaat, Sweets & Desserts, Filter Kaapi & Beverages, Girivalam Fasting Specials.
- **Search & Filter**: Real-time search across English & Tamil dish names, Jain filter, Chef Special filter.
- **Order Types**:
  - `Takeaway / Pickup` (with pickup time slots).
  - `Doorstep Delivery` in Thiruvannamalai (address & landmark inputs).
  - `Dine-in` (with table number selection).
- **Interactive Cart**: Increment, decrement, custom dietary notes per item.
- **Coupons**: Working coupon codes (`GIRIVALAM10` for 10% off, `ROYAL50` for ₹50 off on ₹300+ orders).
- **WhatsApp Direct Checkout**: Automatically formats and encodes a clean, structured WhatsApp message with customer details, order type, ordered dishes, GST breakdown, and sends directly to the SPR WhatsApp hotline (`+91 94432 15678`).

### 4. 🌕 Unique SPR 360° Feature: Girivalam & Pournami Specials (`/girivalam`)
- Tailored for the millions of pilgrims circumambulating Mount Arunachala (14 km).
- Special **Yatri Energy Meal Boxes** in eco-friendly packaging.
- Dedicated **Sattvic Fasting (Vrat)** food (no onion, no garlic, rock salt).
- Pournami full-moon dates calendar and group bus catering bookings.

### 5. 🪑 Table Reservation & Smart QR Dine-in Modal
- Advanced table reservations for families and devotee tour groups.
- Dine-in QR Menu feature preview for hotel rooms and table dining.

### 6. ⭐ Genuine Customer Reviews (`/reviews`)
- Google Reviews summary (4.8★ with 2,450+ reviews).
- Filterable ratings and interactive "Write a Review" modal.

### 7. 📸 Royal Photo Gallery (`/gallery`)
- Categorized photo showcase: Ambience, Dishes, Girivalam & Temple, Kitchen Hygiene.
- Fullscreen Lightbox viewer.

### 8. 📍 Temple Proximity & Contact (`/contact`)
- 350 meters from East Raja Gopuram, Arunachaleswara Temple.
- Interactive Google Maps integration and walking/driving route guide.
- Floating WhatsApp concierge accessible across every page.

---

## 🚀 Running the Project

### Development Server:
```bash
npm run dev
# Starts server at http://localhost:3000/
```

### Production Build:
```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack
- **Framework**: React 18 + Vite 6
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Celebration Effects**: Canvas Confetti
- **PWA**: Web App Manifest & App Icons
