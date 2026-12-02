import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { orderService } from '../services/orderService';

export default function CheckoutModal() {
  const {
    t,
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    setLastOrderResult,
    showToast
  } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isCheckoutOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.items.length === 0) {
      showToast(t('cart_empty_title'), 'error');
      return;
    }

    setSubmitting(true);
    try {
      const result = await orderService.createOrder(
        { name, phone, address, tableNumber, paymentMethod, notes },
        cart
      );

      cart.clearCart();
      setIsCheckoutOpen(false);
      setLastOrderResult(result);

      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#d97706', '#fbbf24', '#ffffff', '#10b981']
        });
      } catch {}

      setName('');
      setPhone('');
      setAddress('');
      setTableNumber('');
      setNotes('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#140e0a] border border-amber-900/40 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        <div className="p-5 border-b border-stone-800 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-serif">{t('checkout_title')}</h3>
            <p className="text-xs text-stone-400">{t('checkout_subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            className="w-8 h-8 rounded-xl bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1">
              {t('checkout_name_label')}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sardor"
              className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1">
              {t('checkout_phone_label')}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          {cart.orderType === 'delivery' && (
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                {t('checkout_address_label')}
              </label>
              <textarea
                rows="2"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t('checkout_address_placeholder')}
                className="w-full px-4 py-2 rounded-xl bg-stone-950 border border-stone-800 text-white text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
          )}

          {cart.orderType === 'dinein' && (
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                {t('checkout_table_label')}
              </label>
              <input
                type="text"
                required
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="4-stol"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white text-sm focus:outline-none focus:border-amber-500"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-2">
              {t('checkout_payment_label')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'cash', icon: 'fa-money-bill-wave text-amber-400', label: t('checkout_pay_cash') },
                { id: 'click', icon: 'fa-mobile-alt text-blue-400', label: 'Click' },
                { id: 'payme', icon: 'fa-credit-card text-emerald-400', label: 'Payme' },
                { id: 'card', icon: 'fa-id-card text-purple-400', label: t('checkout_pay_card') }
              ].map((pm) => (
                <label
                  key={pm.id}
                  className={`flex flex-col items-center p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                    paymentMethod === pm.id
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-stone-800 bg-stone-950 hover:border-amber-500/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value={pm.id}
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                    className="hidden"
                  />
                  <i className={`fas ${pm.icon} mb-1 text-base`}></i>
                  <span className="text-white">{pm.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-300 mb-1">
              {t('checkout_notes_label')}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="..."
              className="w-full px-4 py-2 rounded-xl bg-stone-950 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-sm">
            <span className="text-stone-400">{t('cart_label_total')}</span>
            <span className="font-mono font-bold text-amber-400 text-lg">
              {cart.finalTotal.toLocaleString()} {t('currency')}
            </span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 active:scale-95 transition-all disabled:opacity-60"
          >
            {submitting ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                {t('checkout_submitting')}
              </>
            ) : (
              t('checkout_btn_submit')
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
