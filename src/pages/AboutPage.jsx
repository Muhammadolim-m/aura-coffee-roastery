import React from 'react';
import { useApp } from '../context/AppContext';

export default function AboutPage() {
  const { t } = useApp();

  return (
    <div>
      {/* HERO */}
      <section className="py-20 bg-gradient-to-b from-[#180f0a] to-[#0e0906] border-b border-amber-900/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <i className="fas fa-seedling"></i>
                <span>{t('about_badge')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-white font-serif leading-tight">
                {t('about_title_1')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                  {t('about_title_2')}
                </span>
              </h1>

              <p className="text-stone-300 text-base leading-relaxed">{t('about_desc')}</p>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-stone-800">
                <div>
                  <div className="text-3xl font-bold text-amber-400 font-mono">100%</div>
                  <div className="text-xs text-stone-400 mt-1">{t('about_stat_1')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 font-mono">18+</div>
                  <div className="text-xs text-stone-400 mt-1">{t('about_stat_2')}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400 font-mono">50k+</div>
                  <div className="text-xs text-stone-400 mt-1">{t('about_stat_3')}</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-amber-900/30 group">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80"
                  alt="Cafe Interior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-stone-800 text-xs text-stone-300">
                  <i className="fas fa-quote-left text-amber-500 mr-2"></i>
                  {t('about_quote')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEAN ORIGINS */}
      <section className="py-20 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
            {t('about_origins_tag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
            {t('about_origins_title')}
          </h2>
          <p className="text-stone-400 text-sm mt-2">{t('about_origins_desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: 'fa-globe-africa',
              alt: '1900 - 2200 m',
              title: t('about_origin1_title'),
              desc: t('about_origin1_desc')
            },
            {
              icon: 'fa-globe-americas',
              alt: '1600 - 1900 m',
              title: t('about_origin2_title'),
              desc: t('about_origin2_desc')
            },
            {
              icon: 'fa-fire',
              alt: '1100 - 1300 m',
              title: t('about_origin3_title'),
              desc: t('about_origin3_desc')
            }
          ].map((origin, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-amber-500/40 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-2xl mb-4">
                <i className={`fas ${origin.icon}`}></i>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-mono text-[11px] font-bold">
                {origin.alt}
              </span>
              <h3 className="text-xl font-bold text-white font-serif mt-2">{origin.title}</h3>
              <p className="text-stone-400 text-xs mt-2 leading-relaxed">{origin.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MASTER BARISTAS */}
      <section className="py-20 bg-[#130d09] border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
              {t('about_team_tag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
              {t('about_team_title')}
            </h2>
            <p className="text-stone-400 text-sm mt-2">{t('about_team_desc')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
                name: 'Azamat Qodirov',
                role: t('about_team1_role'),
                desc: t('about_team1_desc')
              },
              {
                img: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80',
                name: 'Nodir Rustamov',
                role: t('about_team2_role'),
                desc: t('about_team2_desc')
              },
              {
                img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
                name: 'Dildora Karimova',
                role: t('about_team3_role'),
                desc: t('about_team3_desc')
              }
            ].map((member, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-stone-950/80 border border-stone-800 text-center group"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-2 border-amber-500/40 group-hover:scale-105 transition-transform"
                />
                <h4 className="text-lg font-bold text-white font-serif">{member.name}</h4>
                <span className="text-amber-400 text-xs font-mono">{member.role}</span>
                <p className="text-stone-400 text-xs mt-2">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-amber-500 font-mono text-xs uppercase tracking-widest font-bold">
            {t('about_gallery_tag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mt-1">
            {t('about_gallery_title')}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80'
          ].map((src, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden aspect-square border border-stone-800 hover:border-amber-500/50 transition-all"
            >
              <img
                src={src}
                alt={`Cafe vibe ${idx + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
