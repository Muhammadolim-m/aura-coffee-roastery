function extractText(val, lang = 'uz') {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.uz || val.ru || val.en || Object.values(val)[0] || '';
}

export function formatTelegramMessage(order) {
  const typeLabel =
    {
      delivery: '🚀 Yetkazib berish (Dostavka)',
      takeaway: '🛍 Olib ketish (Takeaway)',
      dinein: '☕️ Qahvaxonada (Stolga)',
    }[order.orderType] || order.orderType;

  const paymentLabel =
    {
      cash: '💵 Naqd pul',
      click: '📱 Click orqali',
      payme: '💳 Payme orqali',
      card: '💳 Terminal / Karta',
    }[order.customer?.paymentMethod] || order.customer?.paymentMethod;

  let itemsList = '';
  (order.items || []).forEach((item, idx) => {
    const itemName = extractText(item.name);
    const optText = [];
    if (item.options?.size) optText.push(extractText(item.options.size.name));
    if (item.options?.milk && item.options.milk.id !== 'classic') {
      optText.push(extractText(item.options.milk.name));
    }
    if (item.options?.syrup && item.options.syrup.id !== 'none') {
      optText.push(extractText(item.options.syrup.name));
    }
    if (item.options?.sweetness) {
      optText.push(extractText(item.options.sweetness.name || item.options.sweetness));
    }
    if (item.options?.extras?.length) {
      optText.push(item.options.extras.map((e) => extractText(e.name)).join(', '));
    }

    const optionsFormatted = optText.length > 0 ? `<i>(${optText.join(' | ')})</i>` : '';
    const lineTotal = ((item.unitPrice || 0) * (item.quantity || 1)).toLocaleString();
    itemsList += `<b>${idx + 1}. ${itemName}</b> x ${item.quantity} dona = ${lineTotal} so'm\n   ${optionsFormatted}\n`;
  });

  const pricing = order.pricing || {};
  return (
    `🔥 <b>YANGI BUYURTMA #${order.id}</b>\n` +
    `📅 <b>Sana:</b> ${order.formattedDate}\n` +
    `📦 <b>Buyurtma turi:</b> ${typeLabel}\n\n` +
    `👤 <b>Mijoz:</b> ${order.customer?.name || 'Mijoz'}\n` +
    `📞 <b>Telefon:</b> <code>${order.customer?.phone || ''}</code>\n` +
    (order.customer?.address ? `📍 <b>Manzil:</b> ${order.customer.address}\n` : '') +
    (order.customer?.tableNumber ? `🪑 <b>Stol raqami:</b> ${order.customer.tableNumber}\n` : '') +
    `💳 <b>To'lov:</b> ${paymentLabel}\n` +
    (order.customer?.notes ? `📝 <b>Izoh:</b> ${order.customer.notes}\n` : '') +
    `\n🛒 <b>BUYURTMA TARKIBI:</b>\n${itemsList}\n` +
    `💵 Mahsulotlar: ${(pricing.subtotal || 0).toLocaleString()} so'm\n` +
    (pricing.discountAmount > 0
      ? `🎁 Chegirma (${pricing.discountPercent}%): -${pricing.discountAmount.toLocaleString()} so'm\n`
      : '') +
    (order.orderType === 'delivery'
      ? `🚚 Yetkazish: ${
          pricing.deliveryFee === 0 ? 'BEPUL' : `${(pricing.deliveryFee || 0).toLocaleString()} so'm`
        }\n`
      : '') +
    (pricing.tipAmount > 0 ? `💖 Choypoya: ${pricing.tipAmount.toLocaleString()} so'm\n` : '') +
    `\n💰 <b>JAMI TO'LOV:</b> <b>${(pricing.total || 0).toLocaleString()} SO'M</b>\n` +
    `--------------------------------`
  );
}

export async function sendTelegramOrder(order, settings = {}) {
  const token = (process.env.TELEGRAM_BOT_TOKEN || settings.telegramToken || '').trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || settings.telegramChatId || '').trim();

  if (!token || !chatId) {
    return { success: false, reason: 'not_configured' };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatTelegramMessage(order),
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();
    if (data.ok) {
      return { success: true };
    }
    return { success: false, error: data.description || 'Telegram API error' };
  } catch (err) {
    return { success: false, error: err.message };
  }
}
