import { MongoClient } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

let mongoDb = null;

export async function initDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('Database mode: local JSON (server/data/db.json). Set MONGODB_URI in server/.env for MongoDB.');
    return { mode: 'json' };
  }

  const client = new MongoClient(uri);
  await client.connect();
  mongoDb = client.db(process.env.MONGODB_DB || 'mrsweet_wholesale');
  await mongoDb.collection('vendors').createIndex({ phone: 1 }, { unique: true });
  await mongoDb.collection('orders').createIndex({ id: 1 }, { unique: true });
  await mongoDb.collection('otps').createIndex({ phone: 1 }, { unique: true });
  console.log(`Database mode: MongoDB connected (${mongoDb.databaseName})`);
  return { mode: 'mongodb', dbName: mongoDb.databaseName };
}

export function getDbMode() {
  return mongoDb ? 'mongodb' : 'json';
}

function loadJsonDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { vendors: [], otps: {}, orders: [] };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function saveJsonDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

export const store = {
  async saveOtp(phone, otp, expiresAt) {
    if (mongoDb) {
      await mongoDb.collection('otps').updateOne(
        { phone },
        { $set: { phone, otp, expiresAt } },
        { upsert: true }
      );
      return;
    }
    const db = loadJsonDb();
    db.otps[phone] = { otp, expiresAt };
    saveJsonDb(db);
  },

  async getOtp(phone) {
    if (mongoDb) {
      return await mongoDb.collection('otps').findOne({ phone });
    }
    const db = loadJsonDb();
    return db.otps[phone] || null;
  },

  async deleteOtp(phone) {
    if (mongoDb) {
      await mongoDb.collection('otps').deleteOne({ phone });
      return;
    }
    const db = loadJsonDb();
    delete db.otps[phone];
    saveJsonDb(db);
  },

  async findVendorByPhone(phone) {
    if (mongoDb) {
      return await mongoDb.collection('vendors').findOne({ phone }, { projection: { _id: 0 } });
    }
    const db = loadJsonDb();
    return db.vendors.find((v) => v.phone === phone) || null;
  },

  async upsertVendor(vendor) {
    if (mongoDb) {
      await mongoDb.collection('vendors').updateOne(
        { phone: vendor.phone },
        { $set: vendor },
        { upsert: true }
      );
      return vendor;
    }
    const db = loadJsonDb();
    const idx = db.vendors.findIndex((v) => v.phone === vendor.phone);
    if (idx === -1) db.vendors.push(vendor);
    else db.vendors[idx] = vendor;
    saveJsonDb(db);
    return vendor;
  },

  async createOrder(order) {
    if (mongoDb) {
      await mongoDb.collection('orders').insertOne({ ...order });
      return order;
    }
    const db = loadJsonDb();
    db.orders.unshift(order);
    saveJsonDb(db);
    return order;
  },

  async listOrders(phone) {
    if (mongoDb) {
      const query = phone ? { 'vendor.phone': phone } : {};
      return await mongoDb
        .collection('orders')
        .find(query, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .toArray();
    }
    const db = loadJsonDb();
    return phone ? db.orders.filter((o) => o.vendor?.phone === phone) : db.orders;
  },

  async findOrder(filterFnOrQuery) {
    if (mongoDb) {
      return await mongoDb.collection('orders').findOne(filterFnOrQuery, { projection: { _id: 0 } });
    }
    const db = loadJsonDb();
    if (filterFnOrQuery.id) return db.orders.find((o) => o.id === filterFnOrQuery.id) || null;
    if (filterFnOrQuery.$or) {
      const idMatch = filterFnOrQuery.$or.find((c) => c.id)?.id;
      const trkMatch = filterFnOrQuery.$or.find((c) => c['delivery.trackingId'])?.['delivery.trackingId'];
      return db.orders.find((o) => o.id === idMatch || o.delivery?.trackingId === trkMatch) || null;
    }
    return null;
  },

  async updateOrder(order) {
    if (mongoDb) {
      await mongoDb.collection('orders').updateOne({ id: order.id }, { $set: order });
      return order;
    }
    const db = loadJsonDb();
    const idx = db.orders.findIndex((o) => o.id === order.id);
    if (idx !== -1) db.orders[idx] = order;
    saveJsonDb(db);
    return order;
  }
};
