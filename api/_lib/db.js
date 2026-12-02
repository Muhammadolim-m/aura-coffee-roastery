import { MongoClient } from 'mongodb';

const DB_NAME = process.env.MONGODB_DB || 'aura_coffee';

// Serverless-safe connection pool cached across warm invocations
const MONGO_OPTIONS = {
  maxPoolSize: 5, // Small pool per serverless instance
  minPoolSize: 0, // Allow idle connections to close cleanly
  maxIdleTimeMS: 20000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 10000,
};

if (!globalThis._auraMemoryStore) {
  globalThis._auraMemoryStore = {
    orders: [],
    settings: {
      _id: 'cafe_settings',
      managerPhone: '+998712004488',
      telegramToken: '',
      telegramChatId: '',
    },
  };
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return null;
  }

  if (!globalThis._auraMongoPromise) {
    const client = new MongoClient(uri, MONGO_OPTIONS);
    globalThis._auraMongoPromise = client.connect().catch((err) => {
      globalThis._auraMongoPromise = null;
      throw err;
    });
  }

  const client = await globalThis._auraMongoPromise;
  return client.db(DB_NAME);
}

export function getMemoryStore() {
  return globalThis._auraMemoryStore;
}
