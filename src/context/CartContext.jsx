import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const WHATSAPP_PHONE = '917550255256'; // Official Sri Padmavati Restaurant Orders Hotline (+91 75502 55256)
export const HOTEL_RESERVATION_PHONE = '917200088007'; // Sreya Palace Room & Party Hall Booking (+91 72000 88007)

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('spr_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orderType, setOrderType] = useState('takeaway'); // 'takeaway' | 'delivery' | 'dine-in'
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: '',
    landmark: '',
    tableNumber: '',
    pickupTime: 'ASAP (15-20 mins)',
    instructions: '',
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItemState] = useState(null);
  const [quickViewMode, setQuickViewMode] = useState('photo');
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);

  const setQuickViewItem = (item, mode = 'photo') => {
    if (item) {
      setQuickViewMode(mode);
    }
    setQuickViewItemState(item);
  };
  const [orderSuccessModal, setOrderSuccessModal] = useState(false);
  const [lastOrderData, setLastOrderData] = useState(null);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('spr_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  const addToCart = (item, quantity = 1, customNote = '') => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + quantity, note: customNote || i.note }
            : i
        );
      }
      return [...prev, { ...item, quantity, note: customNote }];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(prev =>
      prev.map(i => (i.id === itemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code) => {
    setCouponError('');
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'GIRIVALAM10') {
      setAppliedCoupon({ code: 'GIRIVALAM10', discountPercent: 10, description: 'Girivalam Yatri 10% Off' });
      return true;
    } else if (cleanCode === 'ROYAL50' && subtotal >= 300) {
      setAppliedCoupon({ code: 'ROYAL50', flatDiscount: 50, description: 'SPR Royal ₹50 Off on ₹300+' });
      return true;
    } else {
      setCouponError('Invalid coupon code. Try GIRIVALAM10 or ROYAL50');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  // Calculations
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const packagingFee = orderType === 'dine-in' ? 0 : 20;
  const deliveryFee = orderType === 'delivery' ? (subtotal > 499 ? 0 : 35) : 0;
  const gst = Math.round(subtotal * 0.05); // 5% GST for restaurant food

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discountAmount = Math.round((subtotal * appliedCoupon.discountPercent) / 100);
    } else if (appliedCoupon.flatDiscount) {
      discountAmount = appliedCoupon.flatDiscount;
    }
  }

  const grandTotal = Math.max(0, subtotal + packagingFee + deliveryFee + gst - discountAmount);

  // Generate WhatsApp formatted message and open WhatsApp
  const proceedToWhatsAppOrder = () => {
    if (cartItems.length === 0) return false;

    const typeLabels = {
      'takeaway': '📦 Takeaway / Pickup',
      'delivery': '🛵 Doorstep Delivery (Thiruvannamalai)',
      'dine-in': '🍽️ Dine-in Table Service',
    };

    let msg = `*🙏 SRI PADMAVATI RESTAURANT - THIRUVANNAMALAI*\n`;
    msg += `*Royal Vegetarian Dining - Order Request*\n`;
    msg += `==============================\n`;
    msg += `📍 *Order Type:* ${typeLabels[orderType]}\n`;
    msg += `👤 *Customer Name:* ${customerDetails.name || 'Valued Guest'}\n`;
    msg += `📞 *Phone:* ${customerDetails.phone || 'Provided via WhatsApp'}\n`;

    if (orderType === 'dine-in') {
      msg += `🪑 *Table Number:* ${customerDetails.tableNumber || 'To be seated'}\n`;
    } else if (orderType === 'delivery') {
      msg += `🏠 *Delivery Address:* ${customerDetails.address || 'Thiruvannamalai'}\n`;
      if (customerDetails.landmark) {
        msg += `🚩 *Landmark:* ${customerDetails.landmark}\n`;
      }
    } else {
      msg += `⏰ *Pickup Time:* ${customerDetails.pickupTime}\n`;
    }

    msg += `\n*🍽️ ORDERED DISHES:*\n`;
    cartItems.forEach((item, index) => {
      const codeStr = item.code ? `[#${item.code}] ` : '';
      const tamilStr = item.tamilName ? ` (${item.tamilName})` : '';
      msg += `${index + 1}. *${codeStr}${item.name}*${tamilStr} (x${item.quantity}) - ₹${item.price * item.quantity}\n`;
      if (item.note) {
        msg += `   └ Note: ${item.note}\n`;
      }
    });

    msg += `\n==============================\n`;
    msg += `*Subtotal:* ₹${subtotal}\n`;
    if (packagingFee > 0) msg += `*Packaging:* ₹${packagingFee}\n`;
    if (deliveryFee > 0) msg += `*Delivery:* ₹${deliveryFee}\n`;
    msg += `*GST (5%):* ₹${gst}\n`;
    if (discountAmount > 0) {
      msg += `*Discount (${appliedCoupon?.code}):* -₹${discountAmount}\n`;
    }
    msg += `*⭐ GRAND TOTAL: ₹${grandTotal}*\n`;
    msg += `==============================\n`;

    if (customerDetails.instructions) {
      msg += `\n📝 *Kitchen Request / Dietary Instructions:*\n${customerDetails.instructions}\n`;
    }

    msg += `\n✨ *Thank you! Kindly confirm our order and let us know the preparation time.* 🙏`;

    const encoded = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
    
    // Save last order data
    setLastOrderData({
      items: [...cartItems],
      orderType,
      grandTotal,
      customerDetails: { ...customerDetails }
    });

    setOrderSuccessModal(true);
    window.open(whatsappUrl, '_blank');
    return true;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        orderType,
        setOrderType,
        customerDetails,
        setCustomerDetails,
        appliedCoupon,
        couponCode,
        setCouponCode,
        couponError,
        applyCoupon,
        removeCoupon,
        totalItemsCount,
        subtotal,
        packagingFee,
        deliveryFee,
        gst,
        discountAmount,
        grandTotal,
        isCartOpen,
        setIsCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        quickViewItem,
        setQuickViewItem,
        quickViewMode,
        setQuickViewMode,
        isTableModalOpen,
        setIsTableModalOpen,
        orderSuccessModal,
        setOrderSuccessModal,
        lastOrderData,
        proceedToWhatsAppOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
