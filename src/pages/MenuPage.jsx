import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import ProductCard from '../components/ProductCard';

export default function MenuPage() {
  const { t, getItemText } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const currentCat =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];

  const filtered = MENU_ITEMS.filter((item) => {
    const itemName = getItemText(item.name).toLowerCase();
    const itemDesc = getItemText(item.description).toLowerCase();
    const q = searchQuery.toLowerCase().trim();
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      !q ||
      itemName.includes(q) ||
      itemDesc.includes(q) ||
      (item.tags && item.tags.some((tg) => tg.includes(q)));
    return matchesCat && matchesSearch;
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);

  return (
    <div>
      {/* HEADER & FILTER BAR */}
      <section className="py-12 bg-gradient-to-b from-[#180f0a] to-[#0e0906] border-b border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div>
              <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
                {t('menu_tag')}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif mt-1">
                {t('menu_title')}
              </h1>
              <p className="text-stone-400 text-sm mt-2 max-w-xl">
                {getItemText(currentCat.description)}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-72">
                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 text-sm"></i>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('menu_search_placeholder')}
                  className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-stone-900/90 border border-stone-800 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-all"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 rounded-2xl bg-stone-900/90 border border-stone-800 text-sm text-stone-200 focus:outline-none focus:border-amber-500"
              >
                <option value="default">{t('sort_default')}</option>
                <option value="price-asc">{t('sort_price_asc')}</option>
                <option value="price-desc">{t('sort_price_desc')}</option>
                <option value="rating">{t('sort_rating')}</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-8 pb-2 custom-scrollbar">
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
        </div>
      </section>

      {/* FULL MENU GRID */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        {/* Dynamic Category Info & Unique Badges */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 text-xs text-stone-400 border-b border-stone-800 pb-5">
          <div>
            <div className="font-bold text-white text-base font-serif">
              {sorted.length} {t('menu_sub')}
            </div>
            <div className="text-stone-400 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              {getItemText(currentCat.description)}
            </div>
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

        {/* Grid or Empty */}
        {sorted.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-stone-900 flex items-center justify-center text-amber-500 text-3xl mb-4 border border-stone-800">
              <i className="fas fa-mug-hot"></i>
            </div>
            <h4 className="text-xl font-bold text-white font-serif">{t('menu_empty_title')}</h4>
            <p className="text-stone-400 text-sm mt-1">{t('menu_empty_desc')}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2 rounded-xl bg-amber-500/20 text-amber-400 text-sm font-semibold hover:bg-amber-500/30 transition-all"
            >
              {t('menu_btn_show_all')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sorted.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
