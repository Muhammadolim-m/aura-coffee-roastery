import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-black py-12 border-t border-stone-900 text-stone-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 text-sm font-bold">
            <i className="fas fa-mug-hot"></i>
          </div>
          <span className="text-white font-serif font-bold text-sm tracking-wider uppercase">
            AURA COFFEE
          </span>
          <span className="text-stone-600">|</span>
          <span>{t('footer_rights')}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-stone-400 text-sm">
          <Link to="/menu" className="hover:text-amber-400 transition-colors">
            {t('nav_menu')}
          </Link>
          <Link to="/barista" className="hover:text-amber-400 transition-colors">
            {t('nav_barista')}
          </Link>
          <Link to="/about" className="hover:text-amber-400 transition-colors">
            {t('nav_about')}
          </Link>
          <Link to="/events" className="hover:text-amber-400 transition-colors">
            {t('nav_events')}
          </Link>
          <Link to="/contacts" className="hover:text-amber-400 transition-colors">
            {t('nav_contacts')}
          </Link>
          <Link
            to="/admin"
            className="hover:text-amber-400 font-mono text-xs px-2.5 py-1 rounded bg-stone-900 border border-stone-800"
          >
            {t('nav_admin')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
