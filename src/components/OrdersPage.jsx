import React, { useState, useEffect } from 'react';
import {
  Package,
  Truck,
  CheckCircle2,
  RefreshCw,
  Phone,
  MapPin,
  Banknote,
  CreditCard,
  ArrowLeft,
  Clock,
  ShoppingBag
} from 'lucide-react';
import { fetchVendorOrders, advanceOrderWebhook } from '../utils/wholesaleApi';

const STAGES = [
  { key: 'ORDER_PLACED', label: 'Placed' },
  { key: 'PACKED_AT_MANDOLI', label: 'Packed' },
  { key: 'RIDER_ASSIGNED', label: 'Rider' },
  { key: 'PICKED_UP', label: 'Picked Up' },
  { key: 'OUT_FOR_DELIVERY', label: 'On Way' },
  { key: 'DELIVERED', label: 'Delivered' }
];

export default function OrdersPage({ vendor, onNavigate, onOpenVendorAuth, isApk = false }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [advancingId, setAdvancingId] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const list = await fetchVendorOrders(vendor?.phone);
      setOrders(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [vendor?.phone]);

  const handleSimulateWebhook = async (orderId) => {
    setAdvancingId(orderId);
    try {
      const updated = await advanceOrderWebhook(orderId);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } finally {
      setAdvancingId(null);
    }
  };

  const activeCount = orders.filter((o) => o.delivery?.status !== 'DELIVERED').length;
  const deliveredCount = orders.filter((o) => o.delivery?.status === 'DELIVERED').length;

  return (
    <section className="w-full min-h-[75vh] bg-[#FAF6EE] py-5 sm:py-8 px-3 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Top Action & Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-amber-900/15 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="p-2 rounded-full bg-[#FAF4EB] hover:bg-[#F2E6D5] text-[#8B001D] border border-amber-900/10 cursor-pointer"
              aria-label="Back to Catalog"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-base sm:text-xl font-outfit font-black text-[#18110F]">
                Wholesale Orders &amp; Delivery Status
              </h2>
              <p className="text-xs text-gray-500">
                {vendor?.shopName
                  ? `${vendor.shopName} (${vendor.area || 'Delhi NCR'})`
                  : vendor?.phone
                  ? `Vendor +91 ${vendor.phone}`
                  : 'Mandoli Hub → Shahdara & Ghaziabad Live Tracking'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isApk && !vendor?.phone && (
              <button
                type="button"
                onClick={onOpenVendorAuth}
                className="px-3.5 py-2 rounded-full bg-[#8B001D] text-white text-xs font-bold cursor-pointer"
              >
                Vendor Login
              </button>
            )}
            <button
              type="button"
              onClick={loadOrders}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF4EB] hover:bg-[#F2E6D5] text-[#8B001D] border border-amber-900/15 text-xs font-bold cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          <div className="bg-white rounded-2xl border border-amber-900/10 p-3 sm:p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block">Total Orders</span>
            <span className="text-xl sm:text-2xl font-outfit font-black text-[#18110F]">{orders.length}</span>
          </div>
          <div className="bg-white rounded-2xl border border-amber-900/10 p-3 sm:p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block">In Transit</span>
            <span className="text-xl sm:text-2xl font-outfit font-black text-[#8B001D]">{activeCount}</span>
          </div>
          <div className="bg-white rounded-2xl border border-amber-900/10 p-3 sm:p-4 text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block">Delivered</span>
            <span className="text-xl sm:text-2xl font-outfit font-black text-emerald-700">{deliveredCount}</span>
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-amber-900/15 p-10 text-center shadow-xs">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-outfit font-black text-[#18110F]">No wholesale orders placed yet</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
              Add master boxes from the catalog and place an order to see live Mandoli → Shahdara/Ghaziabad Porter tracking here.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="mt-5 inline-flex items-center gap-2 bg-[#8B001D] hover:bg-[#720617] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>Browse Catalog &amp; Add Boxes</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const currentStatus = order.delivery?.status || 'ORDER_PLACED';
              const stageIdx = Math.max(0, STAGES.findIndex((s) => s.key === currentStatus));
              const isDelivered = currentStatus === 'DELIVERED';

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-amber-900/15 p-4 sm:p-6 shadow-xs space-y-4"
                >
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-900/10">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-base font-outfit font-black text-[#8B001D]">
                          {order.id}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(order.createdAt).toLocaleString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-[#FAF4EB] text-[#8B001D] border border-[#F6D5DA]">
                        {order.paymentMethod === 'ONLINE' ? (
                          <CreditCard className="w-3.5 h-3.5" />
                        ) : (
                          <Banknote className="w-3.5 h-3.5" />
                        )}
                        {order.paymentMethod} · {order.paymentStatus}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-black uppercase ${
                          isDelivered
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {currentStatus.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Visual Delivery Step Progress */}
                  <div className="py-2">
                    <div className="grid grid-cols-6 gap-1 sm:gap-2">
                      {STAGES.map((st, idx) => {
                        const done = idx <= stageIdx;
                        return (
                          <div key={st.key} className="flex flex-col items-center text-center gap-1.5">
                            <div
                              className={`w-full h-2 rounded-full transition-colors ${
                                done ? (isDelivered ? 'bg-emerald-500' : 'bg-[#8B001D]') : 'bg-gray-200'
                              }`}
                            />
                            <span
                              className={`text-[10px] sm:text-[11px] font-outfit leading-tight ${
                                done ? 'font-black text-[#18110F]' : 'font-semibold text-gray-400'
                              }`}
                            >
                              {st.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Itemized Products */}
                  <div className="bg-[#FAF6EE] rounded-2xl p-3.5 sm:p-4 border border-amber-900/10 space-y-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
                      Ordered Master Boxes ({order.boxCount})
                    </span>
                    <div className="divide-y divide-amber-900/10">
                      {(order.items || []).map((item, idx) => (
                        <div key={idx} className="py-1.5 flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-bold text-[#18110F]">
                            {item.name} <span className="text-gray-500 font-semibold">× {item.qty} box</span>
                          </span>
                          <span className="font-extrabold text-[#18110F]">
                            ₹{(Number(item.unitPrice || 0) * Number(item.qty || 1)).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-amber-900/15 flex items-center justify-between text-xs">
                      <span className="text-gray-600">Porter Delivery ({order.delivery?.dropArea})</span>
                      <span className="font-bold text-emerald-700">
                        {order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm sm:text-base font-outfit font-black text-[#8B001D]">
                      <span>Total Amount</span>
                      <span>₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Porter Delivery Info */}
                  <div className="bg-white rounded-2xl p-3.5 border border-amber-900/15 text-xs space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#18110F] flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#8B001D]" />
                        {order.delivery?.partner} · Tracking: {order.delivery?.trackingId}
                      </span>
                      <span className="font-semibold text-gray-600">{order.delivery?.vehicleType}</span>
                    </div>
                    <div className="text-gray-600 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8B001D] shrink-0" />
                      <span>
                        Mandoli Hub → {order.vendor?.shopName || order.delivery?.dropArea} ({order.vendor?.address || order.delivery?.dropArea})
                      </span>
                    </div>
                    {order.delivery?.driverName && (
                      <div className="font-semibold text-emerald-800 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Rider: {order.delivery.driverName} · {order.delivery.driverPhone} ({order.delivery.vehicleNumber})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Webhook Timeline */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
                      Live Webhook Updates
                    </span>
                    {(order.timeline || []).map((step, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                        <div className="flex-1">
                          <span className="font-bold text-[#18110F]">{step.label}</span>
                          <span className="text-gray-600"> — {step.note}</span>
                        </div>
                        <span className="text-[11px] text-gray-400 shrink-0">
                          {new Date(step.timestamp).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    ))}
                  </div>

                  {!isDelivered && (
                    <div className="pt-2 border-t border-amber-900/10 flex justify-end">
                      <button
                        type="button"
                        disabled={advancingId === order.id}
                        onClick={() => handleSimulateWebhook(order.id)}
                        className="text-xs font-bold px-4 py-2 rounded-full bg-[#FAF4EB] hover:bg-[#F3E6D3] text-[#8B001D] border border-[#F6D5DA] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {advancingId === order.id ? 'Updating...' : 'Simulate Next Delivery Webhook →'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
