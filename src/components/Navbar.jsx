import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const {
    lang,
    setLang,
    t,
    cart,
    setIsCartOpen,
    ambientPlaying,
    toggleAmbient,
    mobileMenuOpen,
    setMobileMenuOpen
  } = useApp();

  const langFlags = { uz: '🇺🇿 UZ', ru: '🇷🇺 RU', en: '🇬🇧 EN' };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'text-amber-400 font-bold border-b border-amber-500 pb-0.5 transition-colors'
      : 'hover:text-amber-400 transition-colors';

  return (
    <>
      <nav className="sticky top-0 z-40 bg-[#0e0906]/95 backdrop-blur-xl border-b border-amber-900/20 px-4 lg:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 font-black shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <i className="fas fa-mug-hot text-lg"></i>
            </div>
            <div>
              <span className="text-xl font-bold tracking-wider text-white font-serif uppercase block group-hover:text-amber-400 transition-colors">
                AURA COFFEE
              </span>
              <span className="text-[10px] tracking-widest text-amber-500/90 uppercase block font-mono">
                {t('brand_sub')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-300">
            <NavLink to="/" end className={navLinkClass}>
              {t('nav_home')}
            </NavLink>
            <NavLink to="/menu" className={navLinkClass}>
              {t('nav_menu')}
            </NavLink>
            <NavLink
              to="/barista"
              className={({ isActive }) =>
                `${navLinkClass({ isActive })} flex items-center gap-1.5`
              }
            >
              <span>{t('nav_barista')}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-400 font-mono">
                Lab
              </span>
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              {t('nav_about')}
            </NavLink>
            <NavLink to="/events" className={navLinkClass}>
              {t('nav_events')}
            </NavLink>
            <NavLink to="/contacts" className={navLinkClass}>
              {t('nav_contacts')}
            </NavLink>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white flex items-center justify-center"
            >
              <i className="fas fa-bars"></i>
            </button>

            {/* Language Switcher */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-200 hover:border-amber-500/40 transition-all"
              >
                <span className="font-bold">{langFlags[lang] || '🇺🇿 UZ'}</span>
                <i className="fas fa-chevron-down text-[10px] text-stone-400"></i>
              </button>
              <div className="absolute right-0 top-full pt-1.5 w-32 hidden group-hover:block z-50">
                <div className="bg-stone-900 border border-stone-800 rounded-xl shadow-2xl py-1">
                  <button
                    type="button"
                    onClick={() => setLang('uz')}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-amber-500/20 hover:text-amber-300 flex items-center gap-2 ${
                      lang === 'uz' ? 'text-amber-400 font-bold' : 'text-stone-300'
                    }`}
                  >
                    <span>🇺🇿</span> <span>O&apos;zbek</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('ru')}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-amber-500/20 hover:text-amber-300 flex items-center gap-2 ${
                      lang === 'ru' ? 'text-amber-400 font-bold' : 'text-stone-300'
                    }`}
                  >
                    <span>🇷🇺</span> <span>Русский</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-amber-500/20 hover:text-amber-300 flex items-center gap-2 ${
                      lang === 'en' ? 'text-amber-400 font-bold' : 'text-stone-300'
                    }`}
                  >
                    <span>🇬🇧</span> <span>English</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Ambient Sound Toggle */}
            <button
              type="button"
              onClick={toggleAmbient}
              title={t('nav_ambient')}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all text-xs ${
                ambientPlaying
                  ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                  : 'bg-stone-900/60 border-stone-800 text-stone-400 hover:text-amber-400'
              }`}
            >
              <i
                className={`fas ${
                  ambientPlaying
                    ? 'fa-volume-up animate-pulse text-amber-400'
                    : 'fa-volume-mute text-stone-400'
                }`}
              ></i>
              <span>{t('nav_ambient')}</span>
            </button>

            {/* Admin Link */}
            <Link
              to="/admin"
              title="Admin Panel"
              className="w-9 h-9 rounded-xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/40 text-stone-400 hover:text-amber-400 flex items-center justify-center transition-all text-sm"
            >
              <i className="fas fa-shield-alt"></i>
            </Link>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/20 active:scale-95 transition-all text-sm"
            >
              <i className="fas fa-shopping-bag"></i>
              <span className="hidden sm:inline">{t('nav_cart')}</span>
              <span className="w-5 h-5 rounded-full bg-stone-950 text-amber-400 font-mono text-[11px] font-bold flex items-center justify-center shadow-md">
                {cart.totalCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
        />
      )}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-[#110b08] border-r border-amber-900/30 z-50 p-6 flex flex-col justify-between transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-6">
            <span className="text-lg font-bold text-white font-serif tracking-wider">
              AURA COFFEE
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-8 h-8 rounded-lg bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="flex flex-col space-y-2 text-sm font-medium">
            {[
              { to: '/', label: t('nav_home') },
              { to: '/menu', label: t('nav_menu') },
              { to: '/barista', label: t('nav_barista'), badge: 'Lab' },
              { to: '/about', label: t('nav_about') },
              { to: '/events', label: t('nav_events') },
              { to: '/contacts', label: t('nav_contacts') },
              { to: '/admin', label: 'Admin Panel' }
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-3 border-b border-stone-900 flex items-center justify-between transition-colors ${
                    isActive ? 'text-amber-400 font-bold' : 'text-stone-200 hover:text-amber-400'
                  }`
                }
              >
                <span className="flex items-center gap-2">
                  {item.label}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-400 font-mono">
                      {item.badge}
                    </span>
                  )}
                </span>
                <i className="fas fa-chevron-right text-xs opacity-50"></i>
              </NavLink>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-stone-800">
          <div className="flex gap-2">
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setLang(code);
                  setMobileMenuOpen(false);
                }}
                className={`flex-1 py-2.5 rounded-xl border text-xs font-bold ${
                  lang === code
                    ? 'bg-amber-500 text-stone-950 border-amber-500'
                    : 'bg-stone-900 border-stone-800 text-stone-200'
                }`}
              >
                {langFlags[code]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsCartOpen(true);
            }}
            className="w-full py-3.5 rounded-2xl bg-amber-500 text-stone-950 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
          >
            <i className="fas fa-shopping-bag"></i>
            <span>{t('nav_cart')}</span>
          </button>
        </div>
      </div>
    </>
  );
}
