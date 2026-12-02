import React from 'react';
import { useApp } from '../context/AppContext';
import { orderService } from '../services/orderService';

export default function SuccessModal() {
  const { t, lastOrderResult, setLastOrderResult } = useApp();

  if (!lastOrderResult) return null;

  const { order, telegramResult } = lastOrderResult;
  const tgShareUrl = orderService.getTelegramShareUrl(order);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#140e0a] border border-amber-900/40 rounded-3xl w-full max-w-md p-7 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 text-2xl flex items-center justify-center mx-auto border border-emerald-500/30">
          <i className="fas fa-check"></i>
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          {t('success_badge')}
        </span>

        <h3 className="text-2xl font-bold text-white font-mono">#{order.id}</h3>
        <p className="text-stone-400 text-xs">{t('success_desc')}</p>

        <div className="bg-stone-950/80 p-4 rounded-2xl border border-stone-800 text-left text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-stone-400">{t('success_customer')}</span>
            <span className="font-bold text-white">{order.customer.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-400">{t('success_phone')}</span>
            <span className="font-mono text-amber-400">{order.customer.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-400">{t('cart_label_total')}</span>
            <span className="font-mono font-bold text-emerald-400">
              {order.pricing.total.toLocaleString()} {t('currency')}
            </span>
          </div>
          {telegramResult?.success && (
            <div className="text-[11px] text-emerald-400 pt-1 border-t border-stone-800">
              <i className="fab fa-telegram mr-1"></i> {t('success_tg_sent')}
            </div>
          )}
        </div>

        <div className="space-y-2.5 pt-2">
          <a
            href={tgShareUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 rounded-xl bg-[#229ED9]/20 hover:bg-[#229ED9]/30 text-[#229ED9] border border-[#229ED9]/40 font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <i className="fab fa-telegram-plane"></i>
            <span>{t('success_btn_tg')}</span>
          </a>

          <button
            type="button"
            onClick={() => orderService.printOrderReceipt(order)}
            className="w-full py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <i className="fas fa-print"></i>
            <span>{t('success_btn_receipt')}</span>
          </button>

          <button
            type="button"
            onClick={() => setLastOrderResult(null)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs transition-all"
          >
            {t('success_btn_home')}
          </button>
        </div>
      </div>
    </div>
  );
}
