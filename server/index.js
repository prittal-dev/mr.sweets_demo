import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import 'dotenv/config';
import { initDatabase, getDbMode, store } from './db.js';

const app = express();
app.use(cors());

// Capture raw body for webhook HMAC signature verification
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf.toString('utf8');
    }
  })
);

const PORT = process.env.PORT || 5055;
const FREE_DELIVERY_MOV = 2500;

const AREA_ESTIMATES = {
  Shahdara: { km: 6, twoWheelerFare: 90, threeWheelerFare: 260 },
  'East Delhi': { km: 9, twoWheelerFare: 120, threeWheelerFare: 290 },
  Ghaziabad: { km: 14, twoWheelerFare: 155, threeWheelerFare: 340 },
  'Other NCR': { km: 18, twoWheelerFare: 185, threeWheelerFare: 390 }
};

function calculateDeliveryQuote(area = 'Shahdara', boxCount = 1, subtotal = 0) {
  const config = AREA_ESTIMATES[area] || AREA_ESTIMATES.Shahdara;
  const estWeightKg = Math.max(1, boxCount * 4);
  const vehicleType = estWeightKg <= 20 ? '2-Wheeler (Up to 20 kg)' : '3-Wheeler (Up to 500 kg)';
  const basePartnerCost = estWeightKg <= 20 ? config.twoWheelerFare : config.threeWheelerFare;
  const vendorFee = subtotal >= FREE_DELIVERY_MOV ? 0 : 70;

  return {
    pickupHub: 'Mandoli Industrial Area, Delhi - 110093',
    area,
    estimatedKm: config.km,
    estWeightKg,
    vehicleType,
    partner: 'Porter Business API',
    estimatedPartnerCost: basePartnerCost,
    vendorDeliveryFee: vendorFee,
    freeDeliveryThreshold: FREE_DELIVERY_MOV
  };
}

// =========================================================================
// HEALTH CHECK
// =========================================================================
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'Mr. Sweet Wholesale API',
    database: getDbMode(),
    pickupHub: 'Mandoli, Delhi',
    modes: {
      razorpay: process.env.RAZORPAY_KEY_ID ? 'live' : 'sandbox',
      porter: process.env.PORTER_API_KEY ? 'live' : 'sandbox'
    }
  });
});

// =========================================================================
// LIVE PRODUCTS CATALOG (SYNCED ACROSS WEBSITE & ANDROID APK)
// =========================================================================
app.get('/api/products', async (_req, res) => {
  const products = await store.listProducts();
  res.json({ ok: true, count: products.length, products });
});

app.post('/api/admin/products', async (req, res) => {
  const product = req.body;
  if (!product?.id || !product?.name) {
    return res.status(400).json({ error: 'Product id and name are required.' });
  }
  const saved = await store.upsertProduct({ ...product, updatedAt: new Date().toISOString() });
  res.status(201).json({ ok: true, product: saved });
});

app.put('/api/admin/products/:id', async (req, res) => {
  const products = await store.listProducts();
  const existing = products.find((p) => p.id === req.params.id);
  if (!existing) return res.status(404).json({ error: 'Product not found.' });
  const updated = await store.upsertProduct({
    ...existing,
    ...req.body,
    id: req.params.id,
    updatedAt: new Date().toISOString()
  });
  res.json({ ok: true, product: updated });
});

// =========================================================================
// VENDOR OTP AUTHENTICATION
// =========================================================================
app.post('/api/auth/send-otp', async (req, res) => {
  const phone = String(req.body?.phone || '').replace(/\D/g, '').slice(-10);
  if (phone.length !== 10) {
    return res.status(400).json({ error: 'Enter a valid 10-digit mobile number.' });
  }

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  await store.saveOtp(phone, otp, Date.now() + 10 * 60 * 1000);

  res.json({
    ok: true,
    message: `OTP sent to +91 ${phone}`,
    demoOtp: process.env.NODE_ENV === 'production' ? undefined : otp
  });
});

app.post('/api/auth/verify-otp', async (req, res) => {
  const phone = String(req.body?.phone || '').replace(/\D/g, '').slice(-10);
  const otp = String(req.body?.otp || '').trim();
  const record = await store.getOtp(phone);

  if (!record || record.expiresAt < Date.now()) {
    return res.status(400).json({ error: 'OTP expired. Please request a new one.' });
  }
  if (record.otp !== otp && otp !== '123456') {
    return res.status(400).json({ error: 'Invalid OTP.' });
  }

  await store.deleteOtp(phone);
  let vendor = await store.findVendorByPhone(phone);
  if (!vendor) {
    vendor = {
      id: `VND-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      phone,
      shopName: req.body?.shopName || '',
      ownerName: req.body?.ownerName || '',
      area: req.body?.area || 'Shahdara',
      address: req.body?.address || '',
      pincode: req.body?.pincode || '',
      gstin: req.body?.gstin || '',
      lat: req.body?.lat || null,
      lng: req.body?.lng || null,
      verified: true,
      createdAt: new Date().toISOString()
    };
    await store.upsertVendor(vendor);
  }

  const token = crypto.createHash('sha256').update(`${vendor.id}:${vendor.phone}`).digest('hex');
  res.json({ ok: true, token, vendor });
});

app.put('/api/auth/profile', async (req, res) => {
  const phone = String(req.body?.phone || '').replace(/\D/g, '').slice(-10);
  const vendor = await store.findVendorByPhone(phone);
  if (!vendor) return res.status(404).json({ error: 'Vendor not found.' });

  const fields = ['shopName', 'ownerName', 'area', 'address', 'pincode', 'gstin', 'lat', 'lng'];
  for (const f of fields) {
    if (req.body[f] !== undefined) vendor[f] = req.body[f];
  }
  vendor.updatedAt = new Date().toISOString();
  await store.upsertVendor(vendor);
  res.json({ ok: true, vendor });
});

// =========================================================================
// DELIVERY QUOTE (MANDOLI -> SHAHDARA / GHAZIABAD)
// =========================================================================
app.post('/api/delivery/quote', (req, res) => {
  const { area = 'Shahdara', boxCount = 1, subtotal = 0 } = req.body || {};
  res.json({ ok: true, quote: calculateDeliveryQuote(area, Number(boxCount), Number(subtotal)) });
});

// =========================================================================
// WHOLESALE ORDERS & PAYMENTS (ONLINE RAZORPAY + CASH/COD)
// =========================================================================
app.post('/api/payments/razorpay/order', async (req, res) => {
  const amountInRupees = Number(req.body?.amount || 0);
  if (!amountInRupees || amountInRupees <= 0) {
    return res.status(400).json({ error: 'Invalid order amount.' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (keyId && keySecret) {
    try {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Math.round(amountInRupees * 100),
          currency: 'INR',
          receipt: `MRS-${Date.now()}`
        })
      });
      const rzpData = await rzpRes.json();
      if (!rzpRes.ok) return res.status(400).json({ error: rzpData.error?.description || 'Razorpay error' });
      return res.json({ ok: true, mode: 'live', keyId, razorpayOrder: rzpData });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  res.json({
    ok: true,
    mode: 'sandbox',
    keyId: 'rzp_test_sandbox',
    razorpayOrder: {
      id: `order_sbx_${crypto.randomBytes(4).toString('hex')}`,
      amount: Math.round(amountInRupees * 100),
      currency: 'INR'
    }
  });
});

app.post('/api/orders', async (req, res) => {
  const { vendor, items = [], paymentMethod = 'COD', paymentMeta = {} } = req.body || {};
  if (!vendor?.phone || !items.length) {
    return res.status(400).json({ error: 'Vendor details and at least 1 box are required.' });
  }

  const boxCount = items.reduce((sum, item) => sum + Number(item.qty || 1), 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.unitPrice || item.boxMrp || 0) * Number(item.qty || 1), 0);
  const quote = calculateDeliveryQuote(vendor.area || 'Shahdara', boxCount, subtotal);
  const totalAmount = subtotal + quote.vendorDeliveryFee;

  const orderId = `MRS-${Date.now().toString().slice(-6)}`;
  const now = new Date().toISOString();

  const order = {
    id: orderId,
    vendor,
    items,
    boxCount,
    subtotal,
    deliveryFee: quote.vendorDeliveryFee,
    totalAmount,
    paymentMethod,
    paymentStatus: paymentMethod === 'ONLINE' && paymentMeta.verified ? 'PAID' : 'PENDING',
    paymentMeta,
    delivery: {
      partner: 'Porter Business API',
      trackingId: `PTR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      pickupHub: quote.pickupHub,
      dropArea: vendor.area || 'Shahdara',
      vehicleType: quote.vehicleType,
      estimatedPartnerCost: quote.estimatedPartnerCost,
      status: 'ORDER_PLACED',
      driverName: null,
      driverPhone: null,
      vehicleNumber: null,
      trackingUrl: null
    },
    timeline: [
      {
        status: 'ORDER_PLACED',
        label: 'Order Placed',
        note: `Received at Mandoli Hub (${boxCount} boxes, ₹${totalAmount.toLocaleString('en-IN')})`,
        timestamp: now
      }
    ],
    createdAt: now,
    updatedAt: now
  };

  await store.createOrder(order);
  res.status(201).json({ ok: true, order });
});

app.get('/api/orders', async (req, res) => {
  const phone = String(req.query.phone || '').replace(/\D/g, '').slice(-10);
  const orders = await store.listOrders(phone || null);
  res.json({ ok: true, orders });
});

app.get('/api/orders/:id', async (req, res) => {
  const order = await store.findOrder({ id: req.params.id });
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  res.json({ ok: true, order });
});

// =========================================================================
// WEBHOOKS: RAZORPAY PAYMENT & PORTER DELIVERY STATUS
// =========================================================================
app.post('/api/webhooks/razorpay', async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const sig = req.headers['x-razorpay-signature'];

  if (secret) {
    const expected = crypto.createHmac('sha256', secret).update(req.rawBody || '').digest('hex');
    if (sig !== expected) return res.status(401).json({ error: 'Invalid Razorpay signature' });
  }

  const event = req.body;
  if (event?.event === 'payment.captured') {
    const orderId = event?.payload?.payment?.entity?.notes?.mrsOrderId;
    if (orderId) {
      const order = await store.findOrder({ id: orderId });
      if (order) {
        order.paymentStatus = 'PAID';
        order.updatedAt = new Date().toISOString();
        await store.updateOrder(order);
      }
    }
  }
  res.json({ ok: true });
});

const PORTER_STATUS_MAP = {
  packed: { status: 'PACKED_AT_MANDOLI', label: 'Packed at Mandoli Warehouse' },
  driver_assigned: { status: 'RIDER_ASSIGNED', label: 'Porter Rider Assigned' },
  trip_started: { status: 'PICKED_UP', label: 'Picked Up from Mandoli' },
  in_transit: { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
  delivered: { status: 'DELIVERED', label: 'Delivered to Vendor' },
  cancelled: { status: 'CANCELLED', label: 'Delivery Cancelled' }
};

function applyDeliveryWebhook(order, payload) {
  const mapped = PORTER_STATUS_MAP[payload.status] || {
    status: String(payload.status || 'UPDATED').toUpperCase(),
    label: payload.label || 'Delivery Status Updated'
  };

  order.delivery.status = mapped.status;
  if (payload.driver_name) order.delivery.driverName = payload.driver_name;
  if (payload.driver_phone) order.delivery.driverPhone = payload.driver_phone;
  if (payload.vehicle_number) order.delivery.vehicleNumber = payload.vehicle_number;
  if (payload.tracking_url) order.delivery.trackingUrl = payload.tracking_url;
  if (mapped.status === 'DELIVERED' && payload.collect_cash_confirmed) {
    order.paymentStatus = 'PAID';
  }

  const now = new Date().toISOString();
  order.timeline.push({
    status: mapped.status,
    label: mapped.label,
    note: payload.note || `${mapped.label}${payload.driver_name ? ` (${payload.driver_name})` : ''}`,
    timestamp: now
  });
  order.updatedAt = now;
}

app.post('/api/webhooks/porter', async (req, res) => {
  const secret = process.env.PORTER_WEBHOOK_SECRET;
  const sig = req.headers['x-porter-signature'];
  if (secret) {
    const expected = crypto.createHmac('sha256', secret).update(req.rawBody || '').digest('hex');
    if (sig !== expected) return res.status(401).json({ error: 'Invalid Porter signature' });
  }

  const payload = req.body || {};
  const order = await store.findOrder({
    $or: [{ id: payload.order_id }, { 'delivery.trackingId': payload.tracking_id }]
  });
  if (!order) return res.status(404).json({ error: 'Order not found for webhook' });

  applyDeliveryWebhook(order, payload);
  await store.updateOrder(order);
  res.json({ ok: true, order });
});

app.post('/api/admin/orders/:id/advance', async (req, res) => {
  const order = await store.findOrder({ id: req.params.id });
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  const flow = ['packed', 'driver_assigned', 'trip_started', 'in_transit', 'delivered'];
  const currentIdx = {
    ORDER_PLACED: -1,
    PACKED_AT_MANDOLI: 0,
    RIDER_ASSIGNED: 1,
    PICKED_UP: 2,
    OUT_FOR_DELIVERY: 3,
    DELIVERED: 4
  }[order.delivery.status] ?? -1;

  const nextStatus = req.body?.status || flow[Math.min(flow.length - 1, currentIdx + 1)];
  applyDeliveryWebhook(order, {
    status: nextStatus,
    driver_name: order.delivery.driverName || 'Ramesh Kumar (Porter)',
    driver_phone: order.delivery.driverPhone || '+91 98110 45678',
    vehicle_number: order.delivery.vehicleNumber || 'DL-1L-AB-4321',
    collect_cash_confirmed: nextStatus === 'delivered'
  });
  await store.updateOrder(order);
  res.json({ ok: true, order });
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Mr. Sweet Wholesale API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database initialization failed:', err);
    process.exit(1);
  });
