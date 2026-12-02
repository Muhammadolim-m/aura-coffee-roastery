import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function EventsPage() {
  const { t, showToast } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('1');

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code);
    showToast(`${code} — ${t('special_btn_copy')}`, 'success');
  };

  const handleBooking = (e) => {
    e.preventDefault();
    showToast(t('events_toast_ok'), 'success');
    setName('');
    setPhone('');
  };

  return (
    <div>
      {/* HERO BANNER */}
      <section className="py-16 bg-gradient-to-b from-[#180f0a] to-[#0e0906] border-b border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
            {t('events_tag')}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif mt-2">
            {t('events_title')}
          </h1>
          <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            {t('events_desc')}
          </p>
        </div>
      </section>

      {/* AKSIYALAR GRID */}
      <section className="py-16 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Aksiya 1 */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-stone-900/90 to-stone-950 border border-amber-500/30 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -right-8 -top-8 w-28 h-28 bg-amber-500/10 rounded-full blur-xl"></div>
            <div>
              <span className="px-3 py-1 rounded-full bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider">
                {t('events_p1_badge')}
              </span>
              <h3 className="text-2xl font-bold text-white font-serif mt-4">
                {t('events_p1_title')}
              </h3>
              <p className="text-stone-400 text-xs mt-2 leading-relaxed">{t('events_p1_desc')}</p>
              <div className="mt-4 p-3 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                <span className="font-mono font-bold text-amber-400 text-sm">HAPPY20</span>
                <button
                  type="button"
                  onClick={() => copyCode('HAPPY20')}
                  className="text-xs text-stone-400 hover:text-white"
                >
                  <i className="fas fa-copy"></i>
                </button>
              </div>
            </div>
            <Link
              to="/menu"
              className="mt-6 w-full py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold text-xs text-center border border-amber-500/40 transition-all"
            >
              {t('events_p1_btn')}
            </Link>
          </div>

          {/* Aksiya 2 */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-stone-900/90 to-stone-950 border border-stone-800 shadow-xl flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-stone-800 text-amber-400 font-bold text-xs uppercase tracking-wider">
                AURA Club
              </span>
              <h3 className="text-2xl font-bold text-white font-serif mt-4">
                {t('events_p2_title')}
              </h3>
              <p className="text-stone-400 text-xs mt-2 leading-relaxed">{t('events_p2_desc')}</p>
              <div className="mt-6 flex items-center gap-2">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className="w-8 h-8 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center font-bold text-xs"
                  >
                    {n}
                  </span>
                ))}
                {[4, 5, 6].map((n) => (
                  <span
                    key={n}
                    className="w-8 h-8 rounded-full bg-stone-800 text-stone-500 flex items-center justify-center font-bold text-xs"
                  >
                    {n}
                  </span>
                ))}
                <span className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-400 border border-amber-400 flex items-center justify-center font-bold text-xs">
                  🎁
                </span>
              </div>
            </div>
            <div className="text-xs text-stone-500 mt-6 pt-4 border-t border-stone-800">
              {t('events_p2_note')}
            </div>
          </div>

          {/* Aksiya 3 */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-stone-900/90 to-stone-950 border border-stone-800 shadow-xl flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-stone-800 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                {t('events_p3_badge')}
              </span>
              <h3 className="text-2xl font-bold text-white font-serif mt-4">
                {t('events_p3_title')}
              </h3>
              <p className="text-stone-400 text-xs mt-2 leading-relaxed">{t('events_p3_desc')}</p>
              <div className="mt-4 p-3 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                <span className="font-mono font-bold text-emerald-400 text-sm">KOMBO</span>
                <button
                  type="button"
                  onClick={() => copyCode('KOMBO')}
                  className="text-xs text-stone-400 hover:text-white"
                >
                  <i className="fas fa-copy"></i>
                </button>
              </div>
            </div>
            <Link
              to="/menu"
              className="mt-6 w-full py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs text-center transition-all"
            >
              {t('events_p3_btn')}
            </Link>
          </div>
        </div>
      </section>

      {/* MASTER-KLASSLAR */}
      <section className="py-20 bg-[#130d09] border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
              {t('events_edu_tag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
              {t('events_edu_title')}
            </h2>
            <p className="text-stone-400 text-sm mt-2">{t('events_edu_desc')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              {[
                {
                  icon: 'fa-calendar-alt',
                  title: t('events_c1_title'),
                  time: t('events_c1_time'),
                  desc: t('events_c1_desc')
                },
                {
                  icon: 'fa-paint-brush',
                  title: t('events_c2_title'),
                  time: t('events_c2_time'),
                  desc: t('events_c2_desc')
                },
                {
                  icon: 'fa-flask',
                  title: t('events_c3_title'),
                  time: t('events_c3_time'),
                  desc: t('events_c3_desc')
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-stone-950/80 border border-stone-800 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg flex-shrink-0">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-base font-bold text-white">{item.title}</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-stone-400 text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-3xl bg-stone-950 border border-amber-900/40 shadow-2xl">
              <h3 className="text-xl font-bold text-white font-serif mb-2">
                {t('events_form_title')}
              </h3>
              <p className="text-stone-400 text-xs mb-6">{t('events_form_desc')}</p>

              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    {t('events_form_name')}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sardor"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    {t('events_form_phone')}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    {t('events_form_course')}
                  </label>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
                  >
                    <option value="1">{t('events_c1_title')} ({t('events_c1_time')})</option>
                    <option value="2">{t('events_c2_title')} ({t('events_c2_time')})</option>
                    <option value="3">{t('events_c3_title')} ({t('events_c3_time')})</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
                >
                  {t('events_form_btn')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
