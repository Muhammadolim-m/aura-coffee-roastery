const STORAGE_KEY = 'cafe_orders';

export const orderService = {
  getSettings() {
    const token = localStorage.getItem('cafe_tg_token') || '';
    const chatId = localStorage.getItem('cafe_tg_chat_id') || '';
    const managerPhone = localStorage.getItem('cafe_manager_phone') || '+998712004488';
    return { token, chatId, managerPhone };
  },

  async saveSettings(token, chatId, managerPhone) {
    const cleanToken = (token || '').trim();
    const cleanChatId = (chatId || '').trim();
    const cleanPhone = (managerPhone || '').trim();
    localStorage.setItem('cafe_tg_token', cleanToken);
    localStorage.setItem('cafe_tg_chat_id', cleanChatId);
    if (cleanPhone) localStorage.setItem('cafe_manager_phone', cleanPhone);

    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          telegramToken: cleanToken,
          telegramChatId: cleanChatId,
          managerPhone: cleanPhone || '+998712004488',
        }),
      });
    } catch {
      // Offline / local fallback already saved
    }
  },

  async fetchSettings() {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.settings) {
          return { ...this.getSettings(), ...data.settings };
        }
      }
    } catch {
      // Fallback to localStorage
    }
    return this.getSettings();
  },

  async fetchOrders() {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        if (data.ok && Array.isArray(data.orders)) {
          this.saveOrders(data.orders);
          return { orders: data.orders, storage: data.storage || 'api' };
        }
      }
    } catch {
      // Fallback to localStorage when backend isn't running
    }
    return { orders: this.getOrders(), storage: 'local' };
  },

  getOrders() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveOrders(orders) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  },

  async clearOrders() {
    localStorage.removeItem(STORAGE_KEY);
    try {
      await fetch('/api/orders', { method: 'DELETE' });
    } catch {
      // Local cache already cleared
    }
  },

  extractText(val, lang = 'uz') {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[lang] || val.uz || val.ru || val.en || Object.values(val)[0] || '';
  },

  formatTelegramMessage(order) {
    const typeLabel = {
      delivery: '🚀 Yetkazib berish (Dostavka)',
      takeaway: '🛍 Olib ketish (Takeaway)',
      dinein: '☕️ Qahvaxonada (Stolga)'
    }[order.orderType] || order.orderType;

    const paymentLabel = {
      cash: '💵 Naqd pul',
      click: '📱 Click orqali',
      payme: '💳 Payme orqali',
      card: '💳 Terminal / Karta'
    }[order.customer.paymentMethod] || order.customer.paymentMethod;

    let itemsList = '';
    order.items.forEach((item, idx) => {
      const itemName = this.extractText(item.name);
      const optText = [];
      if (item.options?.size) optText.push(this.extractText(item.options.size.name));
      if (item.options?.milk && item.options.milk.id !== 'classic') optText.push(this.extractText(item.options.milk.name));
      if (item.options?.syrup && item.options.syrup.id !== 'none') optText.push(this.extractText(item.options.syrup.name));
      if (item.options?.sweetness) optText.push(this.extractText(item.options.sweetness.name || item.options.sweetness));
      if (item.options?.extras && item.options.extras.length) {
        optText.push(item.options.extras.map(e => this.extractText(e.name)).join(', '));
      }

      const optionsFormatted = optText.length > 0 ? `<i>(${optText.join(' | ')})</i>` : '';
      itemsList += `<b>${idx + 1}. ${itemName}</b> x ${item.quantity} dona = ${(item.unitPrice * item.quantity).toLocaleString()} so'm\n   ${optionsFormatted}\n`;
    });

    return `🔥 <b>YANGI BUYURTMA #${order.id}</b>\n` +
      `📅 <b>Sana:</b> ${order.formattedDate}\n` +
      `📦 <b>Buyurtma turi:</b> ${typeLabel}\n\n` +
      `👤 <b>Mijoz:</b> ${order.customer.name}\n` +
      `📞 <b>Telefon:</b> <code>${order.customer.phone}</code>\n` +
      (order.customer.address ? `📍 <b>Manzil:</b> ${order.customer.address}\n` : '') +
      (order.customer.tableNumber ? `🪑 <b>Stol raqami:</b> ${order.customer.tableNumber}\n` : '') +
      `💳 <b>To'lov:</b> ${paymentLabel}\n` +
      (order.customer.notes ? `📝 <b>Izoh:</b> ${order.customer.notes}\n` : '') +
      `\n🛒 <b>BUYURTMA TARKIBI:</b>\n${itemsList}\n` +
      `💵 Mahsulotlar: ${order.pricing.subtotal.toLocaleString()} so'm\n` +
      (order.pricing.discountAmount > 0 ? `🎁 Chegirma (${order.pricing.discountPercent}%): -${order.pricing.discountAmount.toLocaleString()} so'm\n` : '') +
      (order.orderType === 'delivery' ? `🚚 Yetkazish: ${order.pricing.deliveryFee === 0 ? 'BEPUL' : order.pricing.deliveryFee.toLocaleString() + " so'm"}\n` : '') +
      (order.pricing.tipAmount > 0 ? `💖 Choypoya: ${order.pricing.tipAmount.toLocaleString()} so'm\n` : '') +
      `\n💰 <b>JAMI TO'LOV:</b> <b>${order.pricing.total.toLocaleString()} SO'M</b>\n` +
      `--------------------------------`;
  },

  async sendToTelegram(order) {
    const { token, chatId } = this.getSettings();
    if (!token || !chatId) {
      return { success: false, reason: 'not_configured' };
    }

    const messageText = this.formatTelegramMessage(order);
    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText,
          parse_mode: 'HTML'
        })
      });

      const data = await response.json();
      if (data.ok) {
        return { success: true };
      }
      return { success: false, error: data.description };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  async createOrder(customerData, cartState) {
    const payload = {
      customer: {
        name: customerData.name || 'Mijoz',
        phone: customerData.phone || '',
        address: customerData.address || '',
        tableNumber: customerData.tableNumber || '',
        paymentMethod: customerData.paymentMethod || 'cash',
        notes: customerData.notes || ''
      },
      orderType: cartState.orderType,
      items: JSON.parse(JSON.stringify(cartState.items)),
      pricing: {
        subtotal: cartState.subtotal,
        discountPercent: cartState.discountPercent,
        discountAmount: cartState.discountAmount,
        deliveryFee: cartState.deliveryFee,
        tipAmount: cartState.tipAmount,
        total: cartState.finalTotal,
        promoCode: cartState.promoCode
      }
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.order) {
          const orders = this.getOrders().filter(o => o.id !== data.order.id);
          orders.unshift(data.order);
          this.saveOrders(orders);

          // If server doesn't have Telegram configured, try client-side settings as fallback
          let telegramResult = data.telegramResult || { success: false, reason: 'not_configured' };
          if (!telegramResult.success && telegramResult.reason === 'not_configured') {
            telegramResult = await this.sendToTelegram(data.order);
          }
          return { order: data.order, telegramResult };
        }
      }
    } catch {
      // Fallback to local creation when API is unreachable
    }

    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const createdAt = new Date().toISOString();

    const order = {
      id: orderId,
      createdAt,
      formattedDate: new Date().toLocaleString('uz-UZ'),
      ...payload,
      status: 'pending'
    };

    const orders = this.getOrders();
    orders.unshift(order);
    this.saveOrders(orders);

    let telegramResult = { success: false, reason: 'not_configured' };
    try {
      telegramResult = await this.sendToTelegram(order);
    } catch (err) {
      telegramResult = { success: false, error: err.message };
    }

    return { order, telegramResult };
  },

  getTelegramShareUrl(order) {
    const text = encodeURIComponent(this.formatTelegramMessage(order).replace(/<[^>]*>?/gm, ''));
    return `https://t.me/share/url?url=${text}`;
  },

  printOrderReceipt(order) {
    if (!order) return;
    const printWindow = window.open('', '_blank', 'width=420,height=650');
    if (!printWindow) return;

    const itemsHtml = order.items.map(i => {
      const name = this.extractText(i.name);
      return `
        <div style="display:flex; justify-content:space-between; margin:4px 0;">
          <span>${name} x${i.quantity}</span>
          <span>${(i.unitPrice * i.quantity).toLocaleString()}</span>
        </div>
      `;
    }).join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Chek #${order.id}</title>
        <style>
          body { font-family: 'Courier New', Courier, monospace; padding: 20px; font-size: 13px; color: #111; max-width: 360px; margin: auto; }
          .center { text-align: center; }
          .line { border-top: 1px dashed #333; margin: 10px 0; }
          .bold { font-weight: bold; }
          .flex { display: flex; justify-content: space-between; margin: 4px 0; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="center">
          <h2 style="margin:4px 0;">AURA COFFEE ROASTERS</h2>
          <div style="font-size:11px;">Toshkent sh., Mirobod t., T. Shevchenko 28</div>
          <div style="font-size:11px;">Tel: +998 71 200 44 88</div>
          <div class="line"></div>
          <div class="bold">BUYURTMA CHEKI #${order.id}</div>
          <div style="font-size:11px;">${order.formattedDate}</div>
        </div>
        <div class="line"></div>
        <div><b>Mijoz:</b> ${order.customer.name}</div>
        <div><b>Tel:</b> ${order.customer.phone}</div>
        ${order.customer.address ? `<div><b>Manzil:</b> ${order.customer.address}</div>` : ''}
        ${order.customer.tableNumber ? `<div><b>Stol:</b> ${order.customer.tableNumber}</div>` : ''}
        <div><b>To'lov:</b> ${order.customer.paymentMethod}</div>
        <div class="line"></div>
        <div class="bold" style="margin-bottom:6px;">BUYURTMA TARKIBI:</div>
        ${itemsHtml}
        <div class="line"></div>
        <div class="flex"><span>Mahsulotlar:</span><span>${order.pricing.subtotal.toLocaleString()} so'm</span></div>
        ${order.pricing.discountAmount > 0 ? `<div class="flex"><span>Chegirma:</span><span>-${order.pricing.discountAmount.toLocaleString()} so'm</span></div>` : ''}
        <div class="flex"><span>Yetkazish:</span><span>${order.pricing.deliveryFee.toLocaleString()} so'm</span></div>
        ${order.pricing.tipAmount > 0 ? `<div class="flex"><span>Choypoya:</span><span>${order.pricing.tipAmount.toLocaleString()} so'm</span></div>` : ''}
        <div class="line"></div>
        <div class="flex bold" style="font-size: 16px;">
          <span>JAMI:</span>
          <span>${order.pricing.total.toLocaleString()} SO'M</span>
        </div>
        <div class="line"></div>
        <div class="center" style="margin-top: 15px; font-size:11px;">
          <div>Xaridingiz uchun tashakkur!</div>
          <div>Yoqimli ishtaha! ☕</div>
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  },

  async updateOrderStatus(orderId, newStatus) {
    const orders = this.getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index > -1) {
      orders[index].status = newStatus;
      this.saveOrders(orders);
    }

    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) return true;
    } catch {
      // Local fallback already updated
    }
    return index > -1;
  }
};
