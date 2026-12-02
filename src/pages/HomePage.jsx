import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES, MENU_ITEMS, TESTIMONIALS } from '../data/menuData';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { t, getItemText, openCustomizer, showToast } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [timerStr, setTimerStr] = useState('00:00:00');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(23, 59, 59, 999);
      const diff = target - now;
      if (diff <= 0) {
        setTimerStr('00:00:00');
        return;
      }
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / 1000 / 60) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setTimerStr(
        `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      );
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentCat =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];

  const filteredItems = MENU_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );
  const displayItems = activeCategory === 'all' ? filteredItems.slice(0, 8) : filteredItems;

  const copyPromo = () => {
    navigator.clipboard?.writeText('HAPPY20');
    showToast(t('special_copied'), 'success');
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative pt-8 pb-20 lg:pt-16 lg:pb-28 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>{t('hero_badge')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-serif tracking-tight leading-[1.15]">
                <span>{t('hero_title')}</span> <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                  {t('hero_title_accent')}
                </span>
              </h1>

              <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                {t('hero_desc')}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/menu"
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-3"
                >
                  <i className="fas fa-utensils"></i>
                  <span>{t('hero_btn_menu')}</span>
                </Link>

                <Link
                  to="/barista"
                  className="px-7 py-3.5 rounded-2xl bg-stone-900/80 hover:bg-stone-800 border border-stone-700/80 hover:border-amber-500/50 text-white font-semibold text-base transition-all flex items-center gap-2.5"
                >
                  <i className="fas fa-magic text-amber-400"></i>
                  <span>{t('hero_btn_builder')}</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-800/80 text-left max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-bold text-amber-400 font-mono">100%</div>
                  <div className="text-xs text-stone-400 mt-0.5">{t('hero_stat_arabica')}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400 font-mono">{t('hero_stat_time_val')}</div>
                  <div className="text-xs text-stone-400 mt-0.5">{t('hero_stat_time')}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400 font-mono">4.9 ★</div>
                  <div className="text-xs text-stone-400 mt-0.5">{t('hero_stat_rating')}</div>
                </div>
              </div>
            </div>

            {/* Hero Image & Steam */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-80 h-96 sm:w-96 sm:h-[440px]">
                <div className="steam-container">
                  <div className="steam-particle"></div>
                  <div className="steam-particle"></div>
                  <div className="steam-particle"></div>
                </div>

                <div className="w-full h-full rounded-[40px] overflow-hidden shadow-2xl shadow-amber-950/40 border border-amber-900/30 relative group">
                  <img
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80"
                    alt="Specialty Coffee"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent"></div>

                  <div className="absolute top-6 left-6 px-3.5 py-2 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-amber-500/30 flex items-center gap-2.5 shadow-lg animate-float-slow">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs">
                      <i className="fas fa-fire"></i>
                    </div>
                    <span className="text-xs font-bold text-white">{t('hero_card_fresh')}</span>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-950/90 backdrop-blur-md border border-stone-800 shadow-xl flex items-center justify-between">
                    <div>
                      <div className="text-xs text-amber-400 font-mono uppercase tracking-wider">
                        {t('hero_card_special')}
                      </div>
                      <div className="text-sm font-bold text-white font-serif">
                        Spanish Caramel Latte
                      </div>
                      <div className="text-xs text-stone-400 font-mono">34 000 {t('currency')}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openCustomizer('spanish-latte')}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors flex items-center gap-1"
                    >
                      <span>{t('btn_order')}</span>
                      <i className="fas fa-arrow-right text-[10px]"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HAPPY HOUR BANNER */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950/80 via-stone-900 to-stone-950 border border-amber-700/30 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 text-2xl flex-shrink-0 shadow-lg shadow-amber-500/20">
              <i className="fas fa-clock"></i>
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[11px] font-bold uppercase tracking-wider font-mono">
                {t('special_tag')}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif mt-1">
                {t('special_title')}
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm mt-0.5">
                <span>{t('special_desc')}</span>{' '}
                <code className="px-2 py-0.5 rounded bg-stone-900 text-amber-400 font-bold border border-amber-500/40">
                  HAPPY20
                </code>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="text-center bg-stone-950/80 px-4 py-2.5 rounded-2xl border border-stone-800">
              <div className="text-[10px] text-stone-400 uppercase tracking-wider">
                {t('special_timer_label')}
              </div>
              <div className="text-xl font-bold font-mono text-amber-400">{timerStr}</div>
            </div>

            <button
              type="button"
              onClick={copyPromo}
              className="px-4 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs transition-all flex items-center gap-2"
            >
              <i className="fas fa-copy"></i>
              <span>{t('special_btn_copy')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* POPULAR MENU PREVIEW */}
      <section className="py-16 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
              {t('menu_tag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
              {t('menu_title')}
            </h2>
          </div>
          <Link
            to="/menu"
            className="px-6 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold text-xs transition-all flex items-center gap-2"
          >
            <span>{t('menu_btn_show_all')}</span>
            <i className="fas fa-arrow-right text-[10px]"></i>
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 custom-scrollbar">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-medium text-xs sm:text-sm whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold shadow-lg shadow-amber-500/25 scale-105'
                  : 'bg-stone-900/80 text-stone-300 border border-stone-800/80 hover:border-amber-500/40 hover:text-white'
              }`}
            >
              <i
                className={`fas ${cat.icon} text-sm ${
                  activeCategory === cat.id ? 'text-stone-950' : 'text-amber-500'
                }`}
              ></i>
              <span>{getItemText(cat.name)}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Category Description & Unique Badges */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 text-xs text-stone-400 border-b border-stone-800/80 pb-4">
          <div className="text-stone-300 text-xs sm:text-sm max-w-xl leading-relaxed">
            {getItemText(currentCat.description)}
          </div>
          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            {currentCat.badges?.map((b, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900 border border-stone-800 text-stone-300 text-xs font-medium shadow-sm hover:border-amber-500/40 transition-colors"
              >
                <i className={`fas ${b.icon} text-amber-500 text-xs`}></i>
                <span>{getItemText(b.text)}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayItems.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all"
          >
            <i className="fas fa-book-open"></i>
            <span>{t('menu_btn_show_all')}</span>
          </Link>
        </div>
      </section>

      {/* VIRTUAL BARISTA CALLOUT */}
      <section className="py-20 bg-[#130d09] border-y border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-stone-950/80 rounded-3xl border border-stone-800/80 p-8 sm:p-12 shadow-2xl">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative mb-4">
                <div className="steam-container" style={{ top: '-30px' }}>
                  <div className="steam-particle"></div>
                  <div className="steam-particle"></div>
                </div>
                <div className="coffee-cup-glass">
                  <div className="cup-layer" style={{ height: '25%', backgroundColor: '#321c10' }}></div>
                  <div className="cup-layer" style={{ height: '12%', backgroundColor: '#b45309' }}></div>
                  <div className="cup-layer" style={{ height: '45%', backgroundColor: '#f5ebe0' }}></div>
                  <div className="cup-layer cup-layer-foam" style={{ height: '16%' }}></div>
                </div>
              </div>
              <span className="text-xs text-stone-400 font-mono">{t('builder_preview')}</span>
            </div>

            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
                {t('builder_tag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif">
                {t('builder_title')}
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed">{t('builder_desc')}</p>
              <div className="pt-2">
                <Link
                  to="/barista"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all"
                >
                  <i className="fas fa-magic"></i>
                  <span>{t('hero_btn_builder')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
            {t('why_tag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
            {t('why_title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: 'fa-seedling', title: t('why_card1_title'), desc: t('why_card1_desc') },
            { icon: 'fa-award', title: t('why_card2_title'), desc: t('why_card2_desc') },
            { icon: 'fa-motorcycle', title: t('why_card3_title'), desc: t('why_card3_desc') },
            { icon: 'fa-bread-slice', title: t('why_card4_title'), desc: t('why_card4_desc') }
          ].map((card, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-stone-950/60 border border-stone-800/80 hover:border-amber-500/40 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl mb-4">
                <i className={`fas ${card.icon}`}></i>
              </div>
              <h4 className="text-lg font-bold text-white font-serif">{card.title}</h4>
              <p className="text-stone-400 text-xs mt-2 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#130d09] border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
              {t('reviews_tag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
              {t('reviews_title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((rev, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-stone-950/70 border border-stone-800/80 flex flex-col justify-between space-y-4 hover:border-amber-500/30 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400 text-xs">
                    {Array.from({ length: rev.rating }).map((_, sIdx) => (
                      <i key={sIdx} className="fas fa-star"></i>
                    ))}
                  </div>
                  <p className="text-stone-300 text-sm italic leading-relaxed">
                    &ldquo;{getItemText(rev.comment)}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-900">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-11 h-11 rounded-full object-cover border border-amber-500/30"
                  />
                  <div>
                    <h5 className="text-sm font-bold text-white font-serif">{rev.name}</h5>
                    <span className="text-[11px] text-amber-500/80 font-mono">
                      {getItemText(rev.role)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
