import { getDb, getMemoryStore } from '../_lib/db.js';

const ALLOWED_STATUSES = ['pending', 'preparing', 'delivering', 'completed', 'ready', 'delivered', 'cancelled'];

export default async function handler(req, res) {
  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ ok: false, error: 'Order ID is required' });
  }

  try {
    const db = await getDb();

    if (req.method === 'PATCH') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const { status } = body;

      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ ok: false, error: 'Invalid status' });
      }

      if (db) {
        const result = await db
          .collection('orders')
          .findOneAndUpdate(
            { id },
            { $set: { status, updatedAt: new Date().toISOString() } },
            { returnDocument: 'after', projection: { _id: 0 } }
          );
        if (!result) {
          return res.status(404).json({ ok: false, error: 'Order not found' });
        }
        return res.status(200).json({ ok: true, order: result });
      }

      const orders = getMemoryStore().orders;
      const idx = orders.findIndex((o) => o.id === id);
      if (idx === -1) {
        return res.status(404).json({ ok: false, error: 'Order not found' });
      }
      orders[idx].status = status;
      orders[idx].updatedAt = new Date().toISOString();
      return res.status(200).json({ ok: true, order: orders[idx] });
    }

    if (req.method === 'DELETE') {
      if (db) {
        await db.collection('orders').deleteOne({ id });
      } else {
        const store = getMemoryStore();
        store.orders = store.orders.filter((o) => o.id !== id);
      }
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
