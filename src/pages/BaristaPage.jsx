import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BUILDER_OPTIONS } from '../data/menuData';

export default function BaristaPage() {
  const { lang, t, getItemText, cart, showToast } = useApp();

  const [base, setBase] = useState('espresso');
  const [milk, setMilk] = useState('whole');
  const [foam, setFoam] = useState('medium');
  const [syrup, setSyrup] = useState('caramel');
  const [toppings, setToppings] = useState(['cinnamon']);

  const toggleTopping = (val) => {
    setToppings((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const baseData = BUILDER_OPTIONS.base[base];
  const milkData = BUILDER_OPTIONS.milk[milk];
  const syrupData = BUILDER_OPTIONS.syrup[syrup];

  let totalPrice = baseData.price + milkData.price + syrupData.price;
  let totalCal = baseData.cal + milkData.cal + syrupData.cal;
  toppings.forEach((tKey) => {
    const tp = BUILDER_OPTIONS.topping[tKey];
    if (tp) {
      totalPrice += tp.price;
      totalCal += tp.cal;
    }
  });

  const baseWord = getItemText(baseData.name).split(' ')[0];
  const milkWord = milk !== 'none' ? getItemText(milkData.name).split(' ')[0] : '';
  const syrupWord = syrup !== 'none' ? getItemText(syrupData.name).split(' ')[0] : '';

  const customName =
    lang === 'ru'
      ? `Авторский Кофе: ${syrupWord} ${milkWord} ${baseWord}`.replace(/\s+/g, ' ').trim()
      : lang === 'en'
      ? `Artisan Custom: ${syrupWord} ${milkWord} ${baseWord}`.replace(/\s+/g, ' ').trim()
      : `Mualliflik Qahvasi: ${syrupWord} ${milkWord} ${baseWord}`.replace(/\s+/g, ' ').trim();

  const foamHeights = { none: '0%', light: '8%', medium: '16%', heavy: '24%' };
  const hasIce = toppings.includes('ice');

  const handleAddToCart = () => {
    const customProduct = {
      id: 'custom-' + Date.now(),
      name: customName,
      price: totalPrice,
      image:
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      description: 'Specialty Custom Artisan Recipe',
      category: 'hot-coffee'
    };

    const options = {
      size: { name: 'Grand (380 ml)', price: 0 },
      milk: { name: getItemText(milkData.name), price: 0 },
      syrup: { name: getItemText(syrupData.name), price: 0 },
      sweetness: 'Custom',
      extras: toppings.map((tp) => ({
        name: getItemText(BUILDER_OPTIONS.topping[tp].name),
        price: 0
      }))
    };

    cart.addItem(customProduct, options, 1);
    showToast(`✨ ${customName} ${t('toast_added')}`, 'success');
  };

  return (
    <main className="py-12 max-w-7xl mx-auto px-4 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
          {t('builder_tag')}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif mt-2">
          {t('builder_title')}
        </h1>
        <p className="text-stone-400 text-sm sm:text-base mt-2">{t('builder_desc')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-stone-950/80 rounded-3xl border border-stone-800/80 p-6 sm:p-10 shadow-2xl">
        {/* Left: Virtual Cup */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-6 border-b lg:border-b-0 lg:border-r border-stone-800">
          <div className="relative mb-6">
            <div
              className="steam-container transition-opacity duration-500"
              style={{ top: '-30px', opacity: hasIce ? 0 : 0.8 }}
            >
              <div className="steam-particle"></div>
              <div className="steam-particle"></div>
              <div className="steam-particle"></div>
            </div>

            <div className="coffee-cup-glass">
              <div
                className="cup-layer"
                style={{ height: `${baseData.height}%`, backgroundColor: baseData.color }}
              ></div>
              <div
                className="cup-layer"
                style={{
                  height: syrup === 'none' ? '0%' : '12%',
                  backgroundColor: syrupData.color
                }}
              ></div>
              {milk !== 'none' && (
                <div
                  className="cup-layer"
                  style={{ height: `${milkData.height}%`, backgroundColor: milkData.color }}
                ></div>
              )}
              {foam !== 'none' && (
                <div
                  className="cup-layer cup-layer-foam"
                  style={{ height: foamHeights[foam] }}
                ></div>
              )}

              {hasIce && (
                <div className="absolute inset-0 flex items-center justify-center gap-2 pointer-events-none">
                  <div className="cup-ice-cube"></div>
                  <div className="cup-ice-cube" style={{ animationDelay: '1s' }}></div>
                </div>
              )}
            </div>

            <div className="w-52 h-4 bg-stone-800/80 rounded-full mx-auto mt-2 blur-sm"></div>
          </div>

          <div className="text-center w-full max-w-sm">
            <h3 className="text-lg font-bold text-white font-serif">{customName}</h3>
            <div className="flex items-center justify-center gap-4 mt-2">
              <span className="text-xs text-stone-400 font-mono">~{totalCal} {t('unit_kcal')}</span>
              <span className="text-stone-700">•</span>
              <span className="text-2xl font-bold text-amber-400 font-mono">
                {totalPrice.toLocaleString()} {t('currency')}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/25 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-magic"></i>
              <span>{t('builder_btn_add')}</span>
            </button>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Base */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              {t('builder_base_label')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {Object.entries(BUILDER_OPTIONS.base).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setBase(key)}
                  className={`p-3 rounded-xl border text-xs text-left transition-all ${
                    base === key
                      ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md font-bold'
                      : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <span className="font-bold block">{getItemText(item.shortLabel)}</span>
                  <span className="text-[11px] opacity-75">
                    {item.price.toLocaleString()} {t('currency')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Milk */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              {t('builder_milk_label')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(BUILDER_OPTIONS.milk).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMilk(key)}
                  className={`p-3 rounded-xl border text-xs text-left transition-all ${
                    milk === key
                      ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md font-bold'
                      : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <span className="font-bold block">{getItemText(item.name)}</span>
                  <span className="text-[11px] opacity-75">
                    {item.price > 0 ? `+${item.price.toLocaleString()} ${t('currency')}` : `0 ${t('currency')}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Syrup */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              {t('builder_syrup_label')}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {Object.entries(BUILDER_OPTIONS.syrup).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSyrup(key)}
                  className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                    syrup === key
                      ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md font-bold'
                      : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  {getItemText(item.name)} {item.price > 0 ? `(+${item.price / 1000}k)` : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Foam */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              {t('builder_foam_label')}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'none', label: t('foam_none') },
                { id: 'light', label: t('foam_light') },
                { id: 'medium', label: t('foam_medium') },
                { id: 'heavy', label: t('foam_heavy') }
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFoam(f.id)}
                  className={`p-2 rounded-xl border text-xs text-center transition-all ${
                    foam === f.id
                      ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md font-bold'
                      : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Toppings */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              {t('builder_topping_label')}
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(BUILDER_OPTIONS.topping).map(([key, item]) => {
                const isActive = toppings.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleTopping(key)}
                    className={`px-3.5 py-2 rounded-xl border text-xs flex items-center gap-1.5 transition-all ${
                      isActive
                        ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md font-bold'
                        : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <i className={`fas ${item.icon}`}></i>
                    <span>
                      {getItemText(item.name)} {item.price > 0 ? `(+${item.price / 1000}k)` : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
