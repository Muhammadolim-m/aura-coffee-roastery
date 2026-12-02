import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data/menuData';

export default function TopTrendingSlider() {
  const { t, getItemText, openCustomizer, cart, showToast } = useApp();
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const topCoffees = MENU_ITEMS.filter(
    (item) => item.category === 'hot-coffee' || item.category === 'cold-coffee'
  )
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 8);

  const slideBy = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = 310;
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      slideBy(1);
    }, 3400);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleSelectCoffee = (item) => {
    if (item.customizable) {
      openCustomizer(item.id);
    } else {
      cart.addItem(item, {}, 1);
      showToast(`☕ "${getItemText(item.name)}" ${t('toast_added')}`, 'success');
    }
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-gradient-to-b from-[#160e09] to-[#110a07] border-b border-amber-900/30 py-5 px-4 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-3.5">
        {/* Top Header Row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/15 border border-amber-500/40 text-amber-400 text-xs sm:text-sm font-bold shadow-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <i className="fas fa-fire text-orange-400"></i>
              <span>{t('top_now_badge')}</span>
            </div>
            <span className="hidden sm:inline text-xs text-stone-400 font-mono">
              {t('hero_stat_rating')} • TOP 8
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label="Previous"
              className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 text-stone-300 hover:text-amber-400 flex items-center justify-center transition-all text-xs"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label="Next"
              className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 text-stone-300 hover:text-amber-400 flex items-center justify-center transition-all text-xs"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Larger Horizontal Slider Cards */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-4 overflow-x-auto custom-scrollbar scroll-smooth pb-1.5"
        >
          {topCoffees.map((item, idx) => {
            const name = getItemText(item.name);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectCoffee(item)}
                className="flex-shrink-0 w-72 sm:w-80 flex items-center gap-4 p-3 rounded-2xl bg-stone-900/80 hover:bg-stone-800/95 border border-stone-800 hover:border-amber-500/50 transition-all group text-left shadow-lg hover:shadow-amber-950/30"
              >
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-stone-700/70">
                  <img
                    src={item.image}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-0 left-0 px-2 py-0.5 rounded-br-xl bg-amber-500 text-stone-950 font-mono font-extrabold text-[11px] shadow">
                    #{idx + 1}
                  </span>
                </div>

                <div className="flex-grow min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-amber-400 flex items-center gap-1">
                      <i className="fas fa-star text-[10px]"></i>
                      <b>{item.rating}</b>
                      <span className="text-stone-500">({item.reviews})</span>
                    </span>
                    <span className="text-[10px] font-mono text-stone-400 bg-stone-950 px-1.5 py-0.5 rounded">
                      {item.volume}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white font-serif group-hover:text-amber-300 transition-colors truncate">
                    {name}
                  </h4>

                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-sm font-bold font-mono text-amber-400">
                      {item.price.toLocaleString()}{' '}
                      <span className="text-[11px] font-normal text-stone-400">
                        {t('currency')}
                      </span>
                    </span>
                    <span className="w-7 h-7 rounded-lg bg-amber-500/15 group-hover:bg-amber-500 text-amber-400 group-hover:text-stone-950 flex items-center justify-center transition-colors text-xs">
                      <i className={`fas ${item.customizable ? 'fa-sliders-h' : 'fa-plus'}`}></i>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
