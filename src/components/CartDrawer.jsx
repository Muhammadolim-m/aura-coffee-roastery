import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function CartDrawer() {
  const {
    t,
    getItemText,
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    showToast
  } = useApp();

  const [promoInput, setPromoInput] = useState('');

  const handleApplyPromo = () => {
    const res = cart.applyPromo(promoInput);
    showToast(res.message, res.success ? 'success' : 'error');
  };

  return (
    <>
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity"
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[440px] bg-[#110b08] border-l border-amber-900/30 z-50 shadow-2xl transform transition-transform duration-300 flex flex-col justify-between ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <i className="fas fa-shopping-bag"></i>
            </div>
            <div>
              <h3 className="text-white font-bold text-base font-serif">{t('cart_title')}</h3>
              <span className="text-[11px] text-stone-400 font-mono">
                {cart.totalCount} {t('cart_items_count')}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-xl bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Order Type Switcher */}
        <div className="px-5 pt-4">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-stone-950 border border-stone-800 text-xs">
            {[
              { id: 'delivery', label: t('cart_type_delivery') },
              { id: 'takeaway', label: t('cart_type_takeaway') },
              { id: 'dinein', label: t('cart_type_dinein') }
            ].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => cart.setOrderType(type.id)}
                className={`py-2 rounded-xl transition-all font-medium text-center ${
                  cart.orderType === type.id
                    ? 'bg-amber-500 text-stone-950 font-bold shadow'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items List */}
        <div className="flex-grow overflow-y-auto p-5 space-y-3 custom-scrollbar">
          {cart.items.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-stone-900 text-amber-500/40 text-2xl flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-mug-hot"></i>
              </div>
              <h4 className="text-white font-bold text-sm">{t('cart_empty_title')}</h4>
              <p className="text-stone-500 text-xs mt-1">{t('cart_empty_desc')}</p>
            </div>
          ) : (
            cart.items.map((item) => {
              const name = getItemText(item.name);
              const optParts = [];
              if (item.options?.size) optParts.push(getItemText(item.options.size.name));
              if (item.options?.milk && item.options.milk.id !== 'classic') {
                optParts.push(getItemText(item.options.milk.name));
              }
              if (item.options?.syrup && item.options.syrup.id !== 'none') {
                optParts.push(getItemText(item.options.syrup.name));
              }
              if (item.options?.extras?.length) {
                optParts.push(item.options.extras.map((e) => getItemText(e.name)).join(', '));
              }

              return (
                <div
                  key={item.key}
                  className="p-3 rounded-2xl bg-stone-900/70 border border-stone-800/80 flex items-center gap-3"
                >
                  <img
                    src={item.image}
                    alt={name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-stone-800"
                  />
                  <div className="flex-grow min-w-0">
                    <h4 className="text-sm font-bold text-white font-serif truncate">{name}</h4>
                    {optParts.length > 0 && (
                      <p className="text-[11px] text-stone-400 line-clamp-1 mt-0.5">
                        {optParts.join(' • ')}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-bold font-mono text-amber-400">
                        {(item.unitPrice * item.quantity).toLocaleString()} {t('currency')}
                      </span>
                      <div className="flex items-center gap-1.5 bg-stone-950 rounded-lg border border-stone-800 px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => cart.updateQuantity(item.key, -1)}
                          className="w-6 h-6 flex items-center justify-center text-stone-400 hover:text-white text-xs"
                        >
                          <i className="fas fa-minus text-[10px]"></i>
                        </button>
                        <span className="text-xs font-bold font-mono text-white w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => cart.updateQuantity(item.key, 1)}
                          className="w-6 h-6 flex items-center justify-center text-amber-400 hover:text-amber-300 text-xs"
                        >
                          <i className="fas fa-plus text-[10px]"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => cart.removeItem(item.key)}
                    title={t('btn_remove')}
                    className="text-stone-600 hover:text-red-400 transition-colors p-1 text-xs"
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {cart.items.length > 0 && (
          <div className="p-5 border-t border-stone-800 bg-[#0d0705] space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={t('cart_promo_placeholder')}
                className="flex-grow px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-500 font-mono uppercase"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold text-xs transition-colors"
              >
                {t('cart_promo_apply')}
              </button>
            </div>

            {/* Barista Tip */}
            <div>
              <div className="text-[11px] text-stone-400 mb-1.5">{t('cart_tip_label')}</div>
              <div className="grid grid-cols-4 gap-1.5 text-[11px] font-mono">
                {[0, 5000, 10000, 15000].map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => cart.setTip(amount)}
                    className={`py-1.5 rounded-lg border transition-all ${
                      cart.tipAmount === amount
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-white'
                    }`}
                  >
                    {amount === 0 ? '0' : `+${amount / 1000}k`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-stone-400 pt-2 border-t border-stone-900">
              <div className="flex justify-between">
                <span>{t('cart_label_subtotal')}</span>
                <span className="font-mono text-white">
                  {cart.subtotal.toLocaleString()} {t('currency')}
                </span>
              </div>
              {cart.discountAmount > 0 && (
                <div className="flex justify-between">
                  <span>{t('cart_label_discount')} ({cart.promoCode}):</span>
                  <span className="font-mono text-emerald-400">
                    -{cart.discountAmount.toLocaleString()} {t('currency')}
                  </span>
                </div>
              )}
              {cart.orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>{t('cart_label_delivery')}</span>
                  <span className="font-mono text-white">
                    {cart.deliveryFee === 0
                      ? t('cart_label_free_delivery')
                      : `${cart.deliveryFee.toLocaleString()} ${t('currency')}`}
                  </span>
                </div>
              )}
              {cart.tipAmount > 0 && (
                <div className="flex justify-between">
                  <span>{t('cart_label_tip')}</span>
                  <span className="font-mono text-amber-400">
                    {cart.tipAmount.toLocaleString()} {t('currency')}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-stone-800">
                <span>{t('cart_label_total')}</span>
                <span className="font-mono text-amber-400">
                  {cart.finalTotal.toLocaleString()} {t('currency')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-extrabold text-sm shadow-xl shadow-amber-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>{t('cart_btn_checkout')}</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
