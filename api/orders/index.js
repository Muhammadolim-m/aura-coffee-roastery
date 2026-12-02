import { getDb, getMemoryStore } from '../_lib/db.js';
import { sendTelegramOrder } from '../_lib/telegram.js';

async function getSettingsFromStore(db) {
  if (db) {
    const doc = await db.collection('settings').findOne({ _id: 'cafe_settings' });
    return doc || {};
  }
  return getMemoryStore().settings;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  try {
    const db = await getDb();
    const storage = db ? 'mongodb' : 'memory';

    if (req.method === 'GET') {
      if (db) {
        const orders = await db
          .collection('orders')
          .find({}, { projection: { _id: 0 } })
          .sort({ createdAt: -1 })
          .limit(200)
          .toArray();
        return res.status(200).json({ ok: true, orders, storage });
      }

      return res.status(200).json({
        ok: true,
        orders: getMemoryStore().orders,
        storage,
      });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const { customer, orderType, items, pricing } = body;

      if (!customer?.phone || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          ok: false,
          error: 'Invalid order payload: customer phone and items are required',
        });
      }

      const order = {
        id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
        createdAt: new Date().toISOString(),
        formattedDate: new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' }),
        customer: {
          name: (customer.name || 'Mijoz').trim(),
          phone: customer.phone.trim(),
          address: (customer.address || '').trim(),
          tableNumber: (customer.tableNumber || '').trim(),
          paymentMethod: customer.paymentMethod || 'cash',
          notes: (customer.notes || '').trim(),
        },
        orderType: orderType || 'delivery',
        items,
        pricing: {
          subtotal: Number(pricing?.subtotal || 0),
          discountPercent: Number(pricing?.discountPercent || 0),
          discountAmount: Number(pricing?.discountAmount || 0),
          deliveryFee: Number(pricing?.deliveryFee || 0),
          tipAmount: Number(pricing?.tipAmount || 0),
          total: Number(pricing?.total || 0),
          promoCode: pricing?.promoCode || null,
        },
        status: 'pending',
      };

      if (db) {
        await db.collection('orders').insertOne({ ...order });
      } else {
        getMemoryStore().orders.unshift(order);
      }

      const settings = await getSettingsFromStore(db);
      const telegramResult = await sendTelegramOrder(order, settings);

      return res.status(201).json({
        ok: true,
        order,
        telegramResult,
        storage,
      });
    }

    if (req.method === 'DELETE') {
      if (db) {
        await db.collection('orders').deleteMany({});
      } else {
        getMemoryStore().orders = [];
      }
      return res.status(200).json({ ok: true, storage });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
