import React from 'react';
import { useApp } from '../context/AppContext';

export default function ProductCard({ item }) {
  const { t, getItemText, cart, openCustomizer, showToast } = useApp();

  const name = getItemText(item.name);
  const desc = getItemText(item.description);
  const badgeText = item.badge ? getItemText(item.badge) : null;

  const handleAction = () => {
    if (item.customizable) {
      openCustomizer(item.id);
    } else {
      cart.addItem(item, {}, 1);
      showToast(`✨ "${name}" ${t('toast_added')}`, 'success');
    }
  };

  return (
    <div className="product-card group rounded-3xl bg-stone-950/70 border border-stone-800/80 hover:border-amber-500/40 overflow-hidden flex flex-col justify-between shadow-lg hover:shadow-amber-950/20">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-stone-900">
          <img
            src={item.image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent"></div>

          {badgeText && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-500 text-stone-950 font-bold text-[10px] uppercase tracking-wider shadow-md">
              {badgeText}
            </span>
          )}

          <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-amber-400 text-[11px] font-bold flex items-center gap-1 border border-stone-800">
            <i className="fas fa-star text-[10px]"></i>
            <span>{item.rating}</span>
          </div>

          <div className="absolute bottom-3 left-3 text-[11px] font-mono text-stone-300 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-lg">
            {item.volume}
          </div>
        </div>

        <div className="p-5 pb-2">
          <h3 className="text-base font-bold text-white font-serif leading-snug group-hover:text-amber-300 transition-colors">
            {name}
          </h3>
          <p className="text-stone-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
            {desc}
          </p>
        </div>
      </div>

      <div className="p-5 pt-3 flex items-center justify-between gap-2 border-t border-stone-900/80 mt-2">
        <div>
          {item.oldPrice && (
            <span className="text-[11px] text-stone-500 line-through font-mono block">
              {item.oldPrice.toLocaleString()} {t('currency')}
            </span>
          )}
          <span className="text-base font-bold text-amber-400 font-mono">
            {item.price.toLocaleString()}{' '}
            <span className="text-[11px] font-normal text-stone-400">{t('currency')}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleAction}
          className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-400 hover:text-stone-950 border border-amber-500/30 font-bold text-xs transition-all flex items-center gap-1.5 active:scale-95"
        >
          <i className={`fas ${item.customizable ? 'fa-sliders-h' : 'fa-plus'} text-[11px]`}></i>
          <span>{item.customizable ? t('menu_btn_customize') : t('btn_add')}</span>
        </button>
      </div>
    </div>
  );
}
