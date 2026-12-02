import { getDb } from './_lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const db = await getDb();
    if (db) {
      await db.command({ ping: 1 });
      return res.status(200).json({
        ok: true,
        service: 'aura-coffee-api',
        database: 'mongodb',
        timestamp: new Date().toISOString(),
      });
    }

    return res.status(200).json({
      ok: true,
      service: 'aura-coffee-api',
      database: 'memory',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err.message,
      timestamp: new Date().toISOString(),
    });
  }
}
