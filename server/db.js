import { MongoClient } from 'mongodb';
import dns from 'dns';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const SEED_PRODUCTS_FILE = path.join(__dirname, 'seedProducts.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

let mongoDb = null;

export async function initDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('Database mode: local JSON (server/data/db.json). Set MONGODB_URI in server/.env for MongoDB.');
    return { mode: 'json' };
  }

  const client = new MongoClient(uri);
  try {
    await client.connect();
  } catch (err) {
    if (err?.code === 'ECONNREFUSED' || String(err?.message).includes('querySrv')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await client.connect();
    } else {
      throw err;
    }
  }
  mongoDb = client.db(process.env.MONGODB_DB || 'mrsweet_wholesale');
  await mongoDb.collection('vendors').createIndex({ phone: 1 }, { unique: true });
  await mongoDb.collection('orders').createIndex({ id: 1 }, { unique: true });
  await mongoDb.collection('otps').createIndex({ phone: 1 }, { unique: true });
  await mongoDb.collection('products').createIndex({ id: 1 }, { unique: true });

  const productCount = await mongoDb.collection('products').countDocuments();
  if (productCount === 0 && fs.existsSync(SEED_PRODUCTS_FILE)) {
    const seed = JSON.parse(fs.readFileSync(SEED_PRODUCTS_FILE, 'utf8'));
    if (seed.length) {
      await mongoDb.collection('products').insertMany(seed);
      console.log(`Seeded ${seed.length} products into MongoDB`);
    }
  }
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
  },

  async listProducts() {
    if (mongoDb) {
      return await mongoDb
        .collection('products')
        .find({}, { projection: { _id: 0 } })
        .sort({ srNo: 1 })
        .toArray();
    }
    const db = loadJsonDb();
    if (!db.products && fs.existsSync(SEED_PRODUCTS_FILE)) {
      db.products = JSON.parse(fs.readFileSync(SEED_PRODUCTS_FILE, 'utf8'));
      saveJsonDb(db);
    }
    return db.products || [];
  },

  async upsertProduct(product) {
    if (mongoDb) {
      await mongoDb.collection('products').updateOne(
        { id: product.id },
        { $set: product },
        { upsert: true }
      );
      return product;
    }
    const db = loadJsonDb();
    const list = db.products || (fs.existsSync(SEED_PRODUCTS_FILE) ? JSON.parse(fs.readFileSync(SEED_PRODUCTS_FILE, 'utf8')) : []);
    const idx = list.findIndex((p) => p.id === product.id);
    if (idx === -1) list.push(product);
    else list[idx] = { ...list[idx], ...product };
    db.products = list;
    saveJsonDb(db);
    return idx === -1 ? product : list[idx];
  }
};
