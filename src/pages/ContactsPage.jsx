import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ContactsPage() {
  const { t, showToast } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState('1');
  const [dateTime, setDateTime] = useState('');
  const [guests, setGuests] = useState('1');
  const [notes, setNotes] = useState('');

  const handleReserve = (e) => {
    e.preventDefault();
    showToast(t('contacts_toast_ok'), 'success');
    setName('');
    setPhone('');
    setDateTime('');
    setNotes('');
  };

  const branches = [
    {
      img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
      badge: 'Flagship',
      highlight: true,
      title: t('contacts_b1_title'),
      address: t('contacts_b1_addr'),
      hours: t('contacts_b1_hours'),
      phone: '+998 71 200 44 88'
    },
    {
      img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
      badge: 'Park View',
      highlight: false,
      title: t('contacts_b2_title'),
      address: t('contacts_b2_addr'),
      hours: t('contacts_b2_hours'),
      phone: '+998 71 200 44 89'
    },
    {
      img: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80',
      badge: 'Roastery',
      highlight: false,
      title: t('contacts_b3_title'),
      address: t('contacts_b3_addr'),
      hours: t('contacts_b3_hours'),
      phone: '+998 71 200 44 90'
    }
  ];

  return (
    <div>
      {/* HERO */}
      <section className="py-16 bg-gradient-to-b from-[#180f0a] to-[#0e0906] border-b border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
            {t('contacts_tag')}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif mt-2">
            {t('contacts_title')}
          </h1>
          <p className="text-stone-400 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            {t('contacts_desc')}
          </p>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="py-16 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {branches.map((b, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl bg-stone-900/70 border shadow-xl flex flex-col justify-between ${
                b.highlight ? 'border-amber-500/40' : 'border-stone-800'
              }`}
            >
              <div>
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-4">
                  <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-bold text-xs ${
                      b.highlight
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-stone-900 text-amber-400 border border-stone-700'
                    }`}
                  >
                    {b.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white font-serif">{b.title}</h3>
                <div className="space-y-2 mt-3 text-xs text-stone-400">
                  <p>
                    <i className="fas fa-map-marker-alt text-amber-500 mr-2"></i> {b.address}
                  </p>
                  <p>
                    <i className="fas fa-clock text-amber-500 mr-2"></i> {b.hours}
                  </p>
                  <p>
                    <i className="fas fa-phone text-amber-500 mr-2"></i>{' '}
                    <span className="font-mono text-amber-400">{b.phone}</span>
                  </p>
                </div>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className={`mt-6 w-full py-2.5 rounded-xl font-bold text-xs text-center transition-colors ${
                  b.highlight
                    ? 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                    : 'bg-stone-800 hover:bg-stone-700 text-white'
                }`}
              >
                <i className="fas fa-directions mr-1"></i> {t('contacts_map_btn')}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* TABLE RESERVATION */}
      <section className="py-20 bg-[#130d09] border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
                {t('contacts_res_tag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
                {t('contacts_res_title')}
              </h2>
              <p className="text-stone-400 text-sm mt-3 leading-relaxed">
                {t('contacts_res_desc')}
              </p>

              <div className="mt-8 space-y-4 text-xs text-stone-300">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <i className="fas fa-wifi"></i>
                  </div>
                  <span>{t('contacts_perk1')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <i className="fas fa-parking"></i>
                  </div>
                  <span>{t('contacts_perk2')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <i className="fas fa-music"></i>
                  </div>
                  <span>{t('contacts_perk3')}</span>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-stone-950 border border-amber-900/40 shadow-2xl">
              <form onSubmit={handleReserve} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      {t('contacts_f_name')}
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
                      {t('contacts_f_phone')}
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
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    {t('contacts_f_branch')}
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
                  >
                    <option value="1">{t('contacts_b1_title')}</option>
                    <option value="2">{t('contacts_b2_title')}</option>
                    <option value="3">{t('contacts_b3_title')}</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      {t('contacts_f_datetime')}
                    </label>
                    <input
                      type="text"
                      required
                      value={dateTime}
                      onChange={(e) => setDateTime(e.target.value)}
                      placeholder={t('contacts_f_datetime_ph')}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      {t('contacts_f_guests')}
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
                    >
                      <option value="1">{t('contacts_f_g1')}</option>
                      <option value="2">{t('contacts_f_g2')}</option>
                      <option value="3">{t('contacts_f_g3')}</option>
                      <option value="4">{t('contacts_f_g4')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    {t('contacts_f_notes')}
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t('contacts_f_notes_ph')}
                    className="w-full px-4 py-2 rounded-xl bg-stone-900 border border-stone-800 text-white text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-bold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
                >
                  {t('contacts_f_btn')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
