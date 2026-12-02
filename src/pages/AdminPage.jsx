import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import { useApp } from '../context/AppContext';

export default function AdminPage() {
  const { lang, setLang, t, showToast } = useApp();
  const [orders, setOrders] = useState(() => orderService.getOrders());
  const [filter, setFilter] = useState('all');
  const [tgModalOpen, setTgModalOpen] = useState(false);

  const [tgToken, setTgToken] = useState('');
  const [tgChatId, setTgChatId] = useState('');
  const [tgPhone, setTgPhone] = useState('');

  const prevCountRef = useRef(orders.length);

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880.0, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch {}
  };

  const syncOrders = async () => {
    const { orders: latest } = await orderService.fetchOrders();
    if (latest.length > prevCountRef.current) {
      playChime();
    }
    prevCountRef.current = latest.length;
    setOrders(latest);
  };

  useEffect(() => {
    syncOrders();
    const interval = setInterval(() => {
      syncOrders();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const refreshOrders = async () => {
    await syncOrders();
  };

  const changeStatus = async (orderId, newStatus) => {
    await orderService.updateOrderStatus(orderId, newStatus);
    await refreshOrders();
  };

  const clearAllOrders = async () => {
    if (window.confirm('Barcha buyurtmalar tarixini tozalashni tasdiqlaysizmi?')) {
      await orderService.clearOrders();
      await refreshOrders();
      showToast('Buyurtmalar tarixi tozalandi', 'info');
    }
  };

  const generateSampleOrder = () => {
    const sampleOrder = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      formattedDate: new Date().toLocaleString('uz-UZ'),
      customer: {
        name: 'Alisher Usmonov',
        phone: '+998 90 987 65 43',
        address: 'Chilonzor 9-mavze, 12-uy',
        paymentMethod: 'click',
        notes: 'Iltimos, salqin bo‘lmasin'
      },
      orderType: 'delivery',
      items: [
        {
          key: 'sample1',
          name: { uz: 'Klassik Kapuchino', ru: 'Классический Капучино', en: 'Classic Cappuccino' },
          unitPrice: 28000,
          quantity: 2,
          options: { size: { name: { uz: 'Katta (350 ml)' } } }
        },
        {
          key: 'sample2',
          name: { uz: 'Bodomli Fransuz Kruassani', ru: 'Миндальный Круассан', en: 'Almond Croissant' },
          unitPrice: 29000,
          quantity: 1,
          options: {}
        }
      ],
      pricing: {
        subtotal: 85000,
        discountPercent: 0,
        discountAmount: 0,
        deliveryFee: 15000,
        tipAmount: 5000,
        total: 105000
      },
      status: 'pending'
    };

    const current = orderService.getOrders();
    current.unshift(sampleOrder);
    orderService.saveOrders(current);
    playChime();
    refreshOrders();
    showToast('Sinov buyurtmasi qo‘shildi!', 'success');
  };

  const openTgModal = async () => {
    const { token, chatId, managerPhone } = await orderService.fetchSettings();
    setTgToken(token);
    setTgChatId(chatId);
    setTgPhone(managerPhone);
    setTgModalOpen(true);
  };

  const saveTgSettings = async () => {
    await orderService.saveSettings(tgToken, tgChatId, tgPhone);
    showToast('Telegram sozlamalari muvaffaqiyatli saqlandi!', 'success');
    setTgModalOpen(false);
  };

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const preparingCount = orders.filter((o) => o.status === 'preparing').length;
  const deliveringCount = orders.filter((o) => o.status === 'delivering').length;
  const completedCount = orders.filter((o) => o.status === 'completed').length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + (o.pricing?.total || 0), 0);

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const statusColors = {
    pending: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    preparing: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
    delivering: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
    completed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    cancelled: 'bg-red-500/20 text-red-400 border-red-500/40'
  };

  const statusLabels = {
    pending: 'Yangi kutilmoqda',
    preparing: 'Tayyorlanmoqda',
    delivering: 'Kuryerda / Yo‘lda',
    completed: 'Yakunlandi',
    cancelled: 'Bekor qilingan'
  };

  return (
    <div className="min-h-screen bg-[#0e0906]">
      {/* Header */}
      <header className="bg-[#140e0a] border-b border-amber-900/30 px-6 py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center text-stone-950 font-bold shadow-lg shadow-amber-500/20"
            >
              <i className="fas fa-mug-hot"></i>
            </Link>
            <div>
              <h1 className="text-lg font-bold text-white font-serif">{t('admin_title')}</h1>
              <p className="text-xs text-stone-400 font-mono">{t('admin_sub')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <div className="flex gap-1 bg-stone-900 p-1 rounded-xl border border-stone-800">
              {['uz', 'ru', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold uppercase ${
                    lang === code ? 'bg-amber-500 text-stone-950' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>{t('admin_live')}</span>
            </span>

            <button
              type="button"
              onClick={openTgModal}
              className="px-4 py-2 rounded-xl bg-[#229ED9]/15 hover:bg-[#229ED9]/25 text-[#229ED9] border border-[#229ED9]/30 text-xs font-bold transition-all flex items-center gap-2"
            >
              <i className="fab fa-telegram-plane"></i>
              <span>{t('admin_tg_btn')}</span>
            </button>

            <Link
              to="/"
              className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition-all"
            >
              <i className="fas fa-external-link-alt mr-1"></i> {t('nav_home')}
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="p-5 rounded-2xl bg-stone-900/60 border border-stone-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-stone-400 uppercase tracking-wider">{t('admin_stat_total')}</div>
              <div className="text-2xl font-bold font-mono text-white mt-1">{orders.length}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
              <i className="fas fa-receipt"></i>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-stone-900/60 border border-stone-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-stone-400 uppercase tracking-wider">
                {t('admin_stat_pending')}
              </div>
              <div className="text-2xl font-bold font-mono text-amber-400 mt-1">{pendingCount}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
              <i className="fas fa-clock"></i>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-stone-900/60 border border-stone-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-stone-400 uppercase tracking-wider">{t('admin_stat_completed')}</div>
              <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                {completedCount}
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xl">
              <i className="fas fa-check-double"></i>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-stone-900/60 border border-stone-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-stone-400 uppercase tracking-wider">{t('admin_stat_revenue')}</div>
              <div className="text-xl font-bold font-mono text-amber-400 mt-1">
                {totalRevenue.toLocaleString()} {t('currency')}
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
              <i className="fas fa-coins"></i>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            {[
              { id: 'all', label: `${t('admin_filter_all')} (${orders.length})` },
              { id: 'pending', label: `${t('admin_filter_pending')} (${pendingCount})` },
              { id: 'preparing', label: `${t('admin_filter_preparing')} (${preparingCount})` },
              { id: 'delivering', label: `${t('admin_filter_delivering')} (${deliveringCount})` },
              { id: 'completed', label: `${t('admin_filter_completed')} (${completedCount})` }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  filter === tab.id
                    ? 'bg-amber-500 text-stone-950 font-bold'
                    : 'bg-stone-900 text-stone-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={clearAllOrders}
              className="px-3 py-2 rounded-xl border border-stone-800 text-red-400 hover:bg-red-500/10 text-xs transition-colors"
            >
              <i className="fas fa-trash-alt mr-1"></i> {t('admin_clear')}
            </button>
            <button
              type="button"
              onClick={generateSampleOrder}
              className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 text-xs font-medium transition-colors"
            >
              <i className="fas fa-plus mr-1"></i> {t('admin_sample')}
            </button>
          </div>
        </div>

        {/* Orders List */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center bg-stone-900/40 rounded-2xl border border-stone-800">
            <i className="fas fa-inbox text-4xl text-stone-600 mb-3"></i>
            <h4 className="text-base font-bold text-white">{t('admin_empty')}</h4>
            <p className="text-xs text-stone-500 mt-1">{t('admin_empty_desc')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <div
                key={order.id}
                className="p-5 rounded-2xl bg-stone-900/70 border border-stone-800 hover:border-stone-700 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-lg font-bold font-mono text-white">#{order.id}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        statusColors[order.status] || ''
                      }`}
                    >
                      {statusLabels[order.status] || order.status}
                    </span>
                    <span className="text-xs text-stone-400 flex items-center gap-1.5">
                      {order.orderType === 'delivery' && (
                        <>
                          <i className="fas fa-motorcycle text-amber-400"></i> Yetkazib berish
                        </>
                      )}
                      {order.orderType === 'takeaway' && (
                        <>
                          <i className="fas fa-shopping-bag text-blue-400"></i> Olib ketish
                        </>
                      )}
                      {order.orderType === 'dinein' && (
                        <>
                          <i className="fas fa-chair text-emerald-400"></i> Stolga
                        </>
                      )}
                    </span>
                  </div>
                  <div className="text-xs text-stone-400 font-mono">
                    <i className="far fa-clock mr-1"></i> {order.formattedDate}
                  </div>
                </div>

                {/* Customer Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-stone-950/60 p-3 rounded-xl border border-stone-800/80">
                  <div>
                    <span className="text-stone-500 block">Mijoz:</span>
                    <span className="font-bold text-white text-sm">{order.customer.name}</span>
                    <div className="text-amber-400 font-mono mt-0.5">{order.customer.phone}</div>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Manzil / Stol:</span>
                    <span className="text-stone-200 font-medium">
                      {order.customer.address ||
                        (order.customer.tableNumber
                          ? 'Stol: ' + order.customer.tableNumber
                          : 'Olib ketish')}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">To&apos;lov &amp; Izoh:</span>
                    <span className="text-stone-200 capitalize font-medium">
                      {order.customer.paymentMethod}
                    </span>
                    {order.customer.notes && (
                      <div className="text-stone-400 italic mt-0.5">
                        &ldquo;{order.customer.notes}&rdquo;
                      </div>
                    )}
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-1.5 text-xs">
                  <div className="text-stone-400 font-semibold mb-1">Buyurtma tarkibi:</div>
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center py-1 border-b border-stone-800/40"
                    >
                      <div className="text-stone-200">
                        <span className="font-bold text-amber-400">{item.quantity}x</span>{' '}
                        {orderService.extractText(item.name)}
                      </div>
                      <div className="font-mono text-stone-300">
                        {(item.unitPrice * item.quantity).toLocaleString()} so&apos;m
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                  <div className="text-sm">
                    <span className="text-stone-400">Jami to&apos;lov:</span>
                    <span className="text-lg font-bold text-amber-400 font-mono ml-2">
                      {order.pricing?.total?.toLocaleString()} so&apos;m
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {order.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => changeStatus(order.id, 'preparing')}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-xs font-bold transition-all"
                      >
                        <i className="fas fa-blender mr-1"></i> Tayyorlash
                      </button>
                    )}

                    {order.status === 'preparing' && (
                      <button
                        type="button"
                        onClick={() => changeStatus(order.id, 'delivering')}
                        className="px-3.5 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-bold transition-all"
                      >
                        <i className="fas fa-motorcycle mr-1"></i> Kuryerga berish
                      </button>
                    )}

                    {order.status !== 'completed' && order.status !== 'cancelled' && (
                      <>
                        <button
                          type="button"
                          onClick={() => changeStatus(order.id, 'completed')}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all"
                        >
                          <i className="fas fa-check mr-1"></i> Yakunlash
                        </button>
                        <button
                          type="button"
                          onClick={() => changeStatus(order.id, 'cancelled')}
                          className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs transition-all"
                        >
                          Bekor qilish
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => orderService.printOrderReceipt(order)}
                      title="Chek chop etish"
                      className="w-8 h-8 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center text-xs"
                    >
                      <i className="fas fa-print"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Telegram Settings Modal */}
      {tgModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#150f0b] border border-amber-900/40 rounded-3xl w-full max-w-lg p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 text-white font-bold text-base font-serif">
                <i className="fab fa-telegram text-[#229ED9] text-xl"></i>
                <span>Telegram Bot Integratsiyasi</span>
              </div>
              <button
                type="button"
                onClick={() => setTgModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Saytdan tushgan har bir buyurtma avtomatik ravishda sizning Telegram guruh yoki kanalingizga borishi uchun <b>@BotFather</b> orqali olingan Bot Token va guruh Chat ID sini kiriting:
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Telegram Bot Token:
                </label>
                <input
                  type="text"
                  value={tgToken}
                  onChange={(e) => setTgToken(e.target.value)}
                  placeholder="123456789:ABCdefGhIJKlmNoPQRstuVWXyz"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Chat / Guruh ID (masalan: -100123456789):
                </label>
                <input
                  type="text"
                  value={tgChatId}
                  onChange={(e) => setTgChatId(e.target.value)}
                  placeholder="-1001234567890 yoki shaxsiy ID"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Menejer / Kafe telefon raqami:
                </label>
                <input
                  type="text"
                  value={tgPhone}
                  onChange={(e) => setTgPhone(e.target.value)}
                  placeholder="+998712004488"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
              💡 <b>Eslatma:</b> Agar bot sozlanmagan bo&apos;lsa ham, barcha buyurtmalar shu yerda avtomatik ko&apos;rinadi va mijozlar to&apos;g&apos;ridan-to&apos;g&apos;ri Telegram link orqali xabar yuborishi mumkin!
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setTgModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-700 text-stone-300 text-xs"
              >
                Yopish
              </button>
              <button
                type="button"
                onClick={saveTgSettings}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
