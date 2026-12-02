import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CUSTOMIZATION_OPTIONS } from '../data/menuData';

export default function CustomizerModal() {
  const { customizingProduct, closeCustomizer, getItemText, t, cart, showToast } = useApp();

  const [size, setSize] = useState(CUSTOMIZATION_OPTIONS.sizes[0]);
  const [milk, setMilk] = useState(CUSTOMIZATION_OPTIONS.milks[0]);
  const [syrup, setSyrup] = useState(CUSTOMIZATION_OPTIONS.syrups[0]);
  const [sweetness, setSweetness] = useState(CUSTOMIZATION_OPTIONS.sweetness[2]);
  const [extras, setExtras] = useState([]);

  useEffect(() => {
    if (customizingProduct) {
      setSize(CUSTOMIZATION_OPTIONS.sizes[0]);
      setMilk(CUSTOMIZATION_OPTIONS.milks[0]);
      setSyrup(CUSTOMIZATION_OPTIONS.syrups[0]);
      setSweetness(CUSTOMIZATION_OPTIONS.sweetness[2]);
      setExtras([]);
    }
  }, [customizingProduct]);

  if (!customizingProduct) return null;

  const p = customizingProduct;
  const name = getItemText(p.name);
  const desc = getItemText(p.description);

  let currentPrice = p.price + (size?.price || 0) + (milk?.price || 0) + (syrup?.price || 0);
  extras.forEach((e) => {
    currentPrice += e.price || 0;
  });

  const toggleExtra = (extra) => {
    setExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const handleConfirm = () => {
    cart.addItem(p, { size, milk, syrup, sweetness, extras }, 1);
    closeCustomizer();
    showToast(`☕ "${name}" ${t('toast_added')}`, 'success');
  };

  return (
    <div
      onClick={closeCustomizer}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#140e0a] border border-amber-900/40 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl p-6 relative"
      >
        <button
          type="button"
          onClick={closeCustomizer}
          className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center z-10"
        >
          <i className="fas fa-times"></i>
        </button>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Image & Info */}
          <div className="md:w-5/12 flex flex-col items-center">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-amber-900/30 group">
              <img
                src={p.image}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block px-2.5 py-1 bg-amber-500/90 text-stone-950 font-bold text-xs rounded-full uppercase tracking-wider mb-1">
                  {p.volume || 'Specialty'}
                </span>
                <h3 className="text-xl font-bold text-white font-serif">{name}</h3>
                <p className="text-amber-200/80 text-xs mt-1 line-clamp-2">{desc}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-stone-400">
              <span>
                <i className="fas fa-fire text-amber-500 mr-1"></i> {p.calories || '150 kkal'}
              </span>
              <span>
                <i className="fas fa-star text-amber-400 mr-1"></i> {p.rating} ({p.reviews})
              </span>
            </div>
          </div>

          {/* Options */}
          <div className="md:w-7/12 space-y-5 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
            {/* 1. Size */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                {t('customizer_size_label')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CUSTOMIZATION_OPTIONS.sizes.map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`p-2.5 rounded-xl border text-left transition-all text-xs flex flex-col justify-between ${
                      size.id === sz.id
                        ? 'border-amber-500 bg-amber-500/10 text-white shadow-lg ring-1 ring-amber-500'
                        : 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="font-semibold block">{getItemText(sz.name)}</span>
                    <span className="text-[11px] text-amber-400 font-mono mt-1">
                      {sz.price > 0 ? `+${sz.price.toLocaleString()} ${t('currency')}` : t('customizer_standard')}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Milk */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                {t('customizer_milk_label')}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CUSTOMIZATION_OPTIONS.milks.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMilk(m)}
                    className={`p-2.5 rounded-xl border text-left transition-all text-xs flex items-center justify-between ${
                      milk.id === m.id
                        ? 'border-amber-500 bg-amber-500/10 text-white shadow-lg ring-1 ring-amber-500'
                        : 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="font-medium">{getItemText(m.name)}</span>
                    <span className="text-[10px] text-amber-400 font-mono">
                      {m.price > 0 ? `+${m.price / 1000}k` : '0'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Syrup */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                {t('customizer_syrup_label')}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CUSTOMIZATION_OPTIONS.syrups.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSyrup(s)}
                    className={`p-2 rounded-xl border text-left transition-all text-xs flex items-center justify-between ${
                      syrup.id === s.id
                        ? 'border-amber-500 bg-amber-500/10 text-white shadow-lg ring-1 ring-amber-500'
                        : 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <span className="font-medium">{getItemText(s.name)}</span>
                    <span className="text-[10px] text-amber-400 font-mono">
                      {s.price > 0 ? `+${s.price / 1000}k` : '—'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Sweetness */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                {t('customizer_sweetness_label')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CUSTOMIZATION_OPTIONS.sweetness.map((sw) => {
                  const isSelected = sweetness.id === sw.id;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setSweetness(sw)}
                      className={`py-2 px-3 rounded-xl border text-center transition-all text-xs ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold'
                          : 'border-stone-800 bg-stone-900/40 text-stone-400 hover:border-stone-700'
                      }`}
                    >
                      {getItemText(sw.name)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Extras */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                {t('customizer_extras_label')}
              </label>
              <div className="flex flex-wrap gap-2">
                {CUSTOMIZATION_OPTIONS.extras.map((ex) => {
                  const isSelected = extras.some((e) => e.id === ex.id);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => toggleExtra(ex)}
                      className={`py-1.5 px-3 rounded-full border text-xs flex items-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-stone-950 font-bold border-amber-500 shadow-md'
                          : 'bg-stone-900/80 text-stone-300 border-stone-800 hover:border-amber-500/50'
                      }`}
                    >
                      <i className={`fas ${isSelected ? 'fa-check' : 'fa-plus'} text-[10px]`}></i>
                      <span>{getItemText(ex.name)}</span>
                      {ex.price > 0 && (
                        <span className="opacity-80">({ex.price.toLocaleString()} {t('currency')})</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between">
          <div>
            <div className="text-xs text-stone-400 uppercase tracking-wider">
              {t('cart_label_total')}
            </div>
            <div className="text-2xl font-bold text-amber-400 font-mono">
              {currentPrice.toLocaleString()}{' '}
              <span className="text-xs text-stone-300 font-normal">{t('currency')}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={closeCustomizer}
              className="px-5 py-2.5 rounded-xl border border-stone-700 text-stone-300 hover:bg-stone-800 transition-colors text-sm"
            >
              {t('customizer_cancel')}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="px-7 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/20 active:scale-95 transition-all text-sm flex items-center gap-2"
            >
              <i className="fas fa-shopping-bag"></i>
              <span>{t('btn_add')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
