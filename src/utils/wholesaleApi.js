const isNativeAndroid =
  typeof window !== 'undefined' && Boolean(window.Capacitor?.isNativePlatform?.());

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (isNativeAndroid ? 'https://mr-sweets.onrender.com/api' : '/api');

const STORAGE_VENDOR_KEY = 'mrsweet_vendor_session';
const STORAGE_ORDERS_KEY = 'mrsweet_wholesale_orders';
const STORAGE_PRODUCTS_KEY = 'mrsweet_products_cache';

export async function fetchLiveProducts() {
  try {
    const data = await tryFetch('/products');
    if (Array.isArray(data.products) && data.products.length > 0) {
      localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(data.products));
      return data.products;
    }
  } catch {
    // Fallback to cached products if offline
  }
  try {
    const cached = localStorage.getItem(STORAGE_PRODUCTS_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
}

const AREA_ESTIMATES = {
  Shahdara: { km: 6, twoWheelerFare: 90, threeWheelerFare: 260 },
  'East Delhi': { km: 9, twoWheelerFare: 120, threeWheelerFare: 290 },
  Ghaziabad: { km: 14, twoWheelerFare: 155, threeWheelerFare: 340 },
  'Other NCR': { km: 18, twoWheelerFare: 185, threeWheelerFare: 390 }
};

export const FREE_DELIVERY_MOV = 2500;

export function getLocalDeliveryQuote(area = 'Shahdara', boxCount = 1, subtotal = 0) {
  const config = AREA_ESTIMATES[area] || AREA_ESTIMATES.Shahdara;
  const estWeightKg = Math.max(1, boxCount * 4);
  const vehicleType = estWeightKg <= 20 ? '2-Wheeler (Up to 20 kg)' : '3-Wheeler (Up to 500 kg)';
  const estimatedPartnerCost = estWeightKg <= 20 ? config.twoWheelerFare : config.threeWheelerFare;
  const vendorDeliveryFee = subtotal >= FREE_DELIVERY_MOV || subtotal === 0 ? 0 : 70;

  return {
    pickupHub: 'Mandoli Industrial Area, Delhi - 110093',
    area,
    estimatedKm: config.km,
    estWeightKg,
    vehicleType,
    partner: 'Porter Business API',
    estimatedPartnerCost,
    vendorDeliveryFee,
    freeDeliveryThreshold: FREE_DELIVERY_MOV
  };
}

export function getSavedVendorSession() {
  try {
    const raw = localStorage.getItem(STORAGE_VENDOR_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveVendorSession(session) {
  try {
    if (session) localStorage.setItem(STORAGE_VENDOR_KEY, JSON.stringify(session));
    else localStorage.removeItem(STORAGE_VENDOR_KEY);
  } catch {
    // ignore storage errors
  }
}

function getLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveLocalOrders(orders) {
  try {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // ignore
  }
}

async function tryFetch(path, options) {
  if (!API_BASE) throw new Error('No backend URL configured');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
      signal: controller.signal,
      ...options
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function sendVendorOtp(phone) {
  const clean = String(phone || '').replace(/\D/g, '').slice(-10);
  if (clean.length !== 10) throw new Error('Enter a valid 10-digit mobile number.');

  try {
    return await tryFetch('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone: clean })
    });
  } catch {
    const otp = '123456';
    return { ok: true, message: `OTP sent to +91 ${clean}`, demoOtp: otp, offline: true };
  }
}

export async function verifyVendorOtp(phone, otp) {
  const clean = String(phone || '').replace(/\D/g, '').slice(-10);
  try {
    const data = await tryFetch('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone: clean, otp })
    });
    saveVendorSession({ token: data.token, vendor: data.vendor });
    return data;
  } catch (err) {
    if (err.message === 'Invalid OTP.' || err.message === 'OTP expired. Please request a new one.') {
      throw err;
    }
    if (String(otp).trim() !== '123456') {
      throw new Error('Invalid OTP. Use 123456 in offline/demo mode.');
    }
    const existing = getSavedVendorSession()?.vendor;
    const vendor =
      existing && existing.phone === clean
        ? existing
        : {
            id: `VND-${clean.slice(-4)}`,
            phone: clean,
            shopName: '',
            ownerName: '',
            area: 'Shahdara',
            address: '',
            pincode: '',
            gstin: '',
            verified: true
          };
    const session = { token: `local_${clean}`, vendor };
    saveVendorSession(session);
    return { ok: true, ...session };
  }
}

export async function updateVendorProfile(profile) {
  try {
    const data = await tryFetch('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profile)
    });
    const prev = getSavedVendorSession();
    saveVendorSession({ token: prev?.token || 'local', vendor: data.vendor });
    return data;
  } catch {
    const prev = getSavedVendorSession();
    const vendor = { ...(prev?.vendor || {}), ...profile, verified: true };
    saveVendorSession({ token: prev?.token || `local_${vendor.phone}`, vendor });
    return { ok: true, vendor };
  }
}

export async function createRazorpayOrder(amount) {
  try {
    return await tryFetch('/payments/razorpay/order', {
      method: 'POST',
      body: JSON.stringify({ amount })
    });
  } catch {
    return {
      ok: true,
      mode: 'sandbox',
      keyId: 'rzp_test_sandbox',
      razorpayOrder: {
        id: `order_sbx_${Date.now().toString().slice(-6)}`,
        amount: Math.round(amount * 100),
        currency: 'INR'
      }
    };
  }
}

export async function placeWholesaleOrder(payload) {
  try {
    const data = await tryFetch('/orders', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    const local = getLocalOrders();
    saveLocalOrders([data.order, ...local.filter((o) => o.id !== data.order.id)]);
    return data;
  } catch {
    const { vendor, items, paymentMethod, paymentMeta = {} } = payload;
    const boxCount = items.reduce((s, i) => s + Number(i.qty || 1), 0);
    const subtotal = items.reduce((s, i) => s + Number(i.unitPrice || 0) * Number(i.qty || 1), 0);
    const quote = getLocalDeliveryQuote(vendor.area, boxCount, subtotal);
    const totalAmount = subtotal + quote.vendorDeliveryFee;
    const now = new Date().toISOString();

    const order = {
      id: `MRS-${Date.now().toString().slice(-6)}`,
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
        trackingId: `PTR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        pickupHub: quote.pickupHub,
        dropArea: vendor.area || 'Shahdara',
        vehicleType: quote.vehicleType,
        estimatedPartnerCost: quote.estimatedPartnerCost,
        status: 'ORDER_PLACED',
        driverName: null,
        driverPhone: null,
        vehicleNumber: null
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
    const local = getLocalOrders();
    saveLocalOrders([order, ...local]);
    return { ok: true, order };
  }
}

export async function fetchVendorOrders(phone) {
  try {
    const data = await tryFetch(`/orders?phone=${encodeURIComponent(phone || '')}`);
    saveLocalOrders(data.orders || []);
    return data.orders || [];
  } catch {
    const all = getLocalOrders();
    return phone ? all.filter((o) => o.vendor?.phone === phone) : all;
  }
}

const LOCAL_FLOW = [
  { status: 'PACKED_AT_MANDOLI', label: 'Packed at Mandoli Warehouse', note: 'Master cartons sealed & ready for dispatch' },
  { status: 'RIDER_ASSIGNED', label: 'Porter Rider Assigned', note: 'Ramesh Kumar (Porter) assigned · DL-1L-AB-4321' },
  { status: 'PICKED_UP', label: 'Picked Up from Mandoli', note: 'Dispatched from Mandoli Industrial Area' },
  { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', note: 'En route to vendor shop' },
  { status: 'DELIVERED', label: 'Delivered to Vendor', note: 'Delivered & POD confirmed' }
];

export async function advanceOrderWebhook(orderId) {
  try {
    const data = await tryFetch(`/admin/orders/${encodeURIComponent(orderId)}/advance`, {
      method: 'POST',
      body: JSON.stringify({})
    });
    const local = getLocalOrders().map((o) => (o.id === orderId ? data.order : o));
    saveLocalOrders(local);
    return data.order;
  } catch {
    const local = getLocalOrders();
    const idx = local.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const order = { ...local[idx] };
    const currentStep = LOCAL_FLOW.findIndex((s) => s.status === order.delivery.status);
    const next = LOCAL_FLOW[Math.min(LOCAL_FLOW.length - 1, currentStep + 1)];
    if (order.delivery.status === 'DELIVERED') return order;

    order.delivery = {
      ...order.delivery,
      status: next.status,
      driverName: order.delivery.driverName || 'Ramesh Kumar (Porter)',
      driverPhone: order.delivery.driverPhone || '+91 98110 45678',
      vehicleNumber: order.delivery.vehicleNumber || 'DL-1L-AB-4321'
    };
    if (next.status === 'DELIVERED') {
      order.paymentStatus = 'PAID';
    }
    order.timeline = [
      ...order.timeline,
      { status: next.status, label: next.label, note: next.note, timestamp: new Date().toISOString() }
    ];
    order.updatedAt = new Date().toISOString();
    local[idx] = order;
    saveLocalOrders(local);
    return order;
  }
}
