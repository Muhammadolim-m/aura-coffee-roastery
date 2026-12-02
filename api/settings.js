import { getDb, getMemoryStore } from './_lib/db.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  try {
    const db = await getDb();

    if (req.method === 'GET') {
      const doc = db
        ? (await db.collection('settings').findOne({ _id: 'cafe_settings' })) || {}
        : getMemoryStore().settings;

      const hasToken = Boolean(process.env.TELEGRAM_BOT_TOKEN || doc.telegramToken);
      const chatId = process.env.TELEGRAM_CHAT_ID || doc.telegramChatId || '';

      return res.status(200).json({
        ok: true,
        settings: {
          managerPhone: doc.managerPhone || '+998712004488',
          telegramChatId: chatId,
          telegramConfigured: Boolean(hasToken && chatId),
        },
      });
    }

    if (req.method === 'PUT') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const updates = {
        managerPhone: (body.managerPhone || '+998712004488').trim(),
        telegramChatId: (body.telegramChatId || '').trim(),
        updatedAt: new Date().toISOString(),
      };
      if (typeof body.telegramToken === 'string' && body.telegramToken.trim()) {
        updates.telegramToken = body.telegramToken.trim();
      }

      if (db) {
        await db
          .collection('settings')
          .updateOne({ _id: 'cafe_settings' }, { $set: updates }, { upsert: true });
      } else {
        getMemoryStore().settings = { ...getMemoryStore().settings, ...updates };
      }

      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
