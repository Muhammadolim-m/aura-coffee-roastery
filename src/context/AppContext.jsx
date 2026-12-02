import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { MENU_ITEMS } from '../data/menuData';
import { cafeAmbience } from '../services/ambientSound';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Language state
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('cafe_lang') || 'uz';
    return ['uz', 'ru', 'en'].includes(saved) ? saved : 'uz';
  });

  const setLang = useCallback((newLang) => {
    if (!['uz', 'ru', 'en'].includes(newLang)) return;
    setLangState(newLang);
    localStorage.setItem('cafe_lang', newLang);
  }, []);

  const t = useCallback((key) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.uz;
    return dict[key] || TRANSLATIONS.uz[key] || key;
  }, [lang]);

  const getItemText = useCallback((field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.uz || Object.values(field)[0] || '';
  }, [lang]);

  // Cart state
  const [cartItems, setCartItems] = useState(() => {
    try {
      const data = localStorage.getItem('aura_cafe_cart');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });
  const [orderType, setOrderType] = useState('delivery');
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [tipAmount, setTipAmount] = useState(0);

  useEffect(() => {
    localStorage.setItem('aura_cafe_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const generateItemKey = (productId, options) => {
    const optStr = JSON.stringify(options || {});
    return `${productId}_${btoa(encodeURIComponent(optStr)).substring(0, 16)}`;
  };

  const addItem = useCallback((product, options = {}, quantity = 1) => {
    const itemKey = generateItemKey(product.id, options);
    let unitPrice = product.price;
    if (options.size?.price) unitPrice += options.size.price;
    if (options.milk?.price) unitPrice += options.milk.price;
    if (options.syrup?.price) unitPrice += options.syrup.price;
    if (Array.isArray(options.extras)) {
      options.extras.forEach((ex) => {
        if (ex.price) unitPrice += ex.price;
      });
    }

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.key === itemKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [
        ...prev,
        {
          key: itemKey,
          productId: product.id,
          name: product.name,
          image: product.image,
          basePrice: product.price,
          unitPrice,
          quantity,
          options
        }
      ];
    });
  }, []);

  const updateQuantity = useCallback((itemKey, change) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((itemKey) => {
    setCartItems((prev) => prev.filter((i) => i.key !== itemKey));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setPromoCode('');
    setDiscountPercent(0);
    setTipAmount(0);
  }, []);

  const applyPromo = useCallback((code) => {
    const cleanCode = (code || '').trim().toUpperCase();
    if (cleanCode === 'HAPPY20' || cleanCode === 'AROMA20') {
      setPromoCode(cleanCode);
      setDiscountPercent(20);
      return { success: true, message: `20% ${t('toast_promo_ok')}` };
    }
    if (cleanCode === 'KOMBO' || cleanCode === 'KOFEYNYA') {
      setPromoCode(cleanCode);
      setDiscountPercent(10);
      return { success: true, message: `10% ${t('toast_promo_ok')}` };
    }
    return { success: false, message: t('toast_promo_bad') };
  }, [t]);

  const removePromo = useCallback(() => {
    setPromoCode('');
    setDiscountPercent(0);
  }, []);

  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const deliveryFee =
    orderType !== 'delivery' || subtotal === 0 ? 0 : subtotal >= 100000 ? 0 : 15000;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee + tipAmount);

  // UI Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customizingProduct, setCustomizingProduct] = useState(null);
  const [lastOrderResult, setLastOrderResult] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openCustomizer = useCallback((productId) => {
    const product = MENU_ITEMS.find((p) => p.id === productId);
    if (product) setCustomizingProduct(product);
  }, []);

  const closeCustomizer = useCallback(() => {
    setCustomizingProduct(null);
  }, []);

  // Toast Notifications
  const [toasts, setToasts] = useState([]);
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3400);
  }, []);

  // Ambient Sound
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const toggleAmbient = useCallback(() => {
    const next = cafeAmbience.toggle();
    setAmbientPlaying(next);
  }, []);

  const value = {
    lang,
    setLang,
    t,
    getItemText,
    cart: {
      items: cartItems,
      orderType,
      setOrderType,
      promoCode,
      discountPercent,
      tipAmount,
      setTip: setTipAmount,
      totalCount,
      subtotal,
      deliveryFee,
      discountAmount,
      finalTotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromo,
      removePromo
    },
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    customizingProduct,
    openCustomizer,
    closeCustomizer,
    lastOrderResult,
    setLastOrderResult,
    mobileMenuOpen,
    setMobileMenuOpen,
    toasts,
    showToast,
    ambientPlaying,
    toggleAmbient
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
