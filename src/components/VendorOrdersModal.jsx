import React, { useState, useEffect } from 'react';
import { X, Package, Truck, CheckCircle2, RefreshCw, Phone, MapPin, Banknote, CreditCard } from 'lucide-react';
import { fetchVendorOrders, advanceOrderWebhook } from '../utils/wholesaleApi';

export default function VendorOrdersModal({ isOpen, onClose, vendor }) {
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
    if (isOpen) {
      loadOrders();
    }
  }, [isOpen, vendor?.phone]);

  if (!isOpen) return null;

  const handleSimulateWebhook = async (orderId) => {
    setAdvancingId(orderId);
    try {
      const updated = await advanceOrderWebhook(orderId);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } finally {
      setAdvancingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vendor Orders & Delivery Tracking"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] bg-[#FFFDF9] rounded-3xl border border-amber-900/15 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#8B001D] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] font-outfit font-bold uppercase tracking-widest text-amber-300 block">
              Mandoli Hub Dispatch &amp; Porter Webhooks
            </span>
            <h2 className="text-lg font-outfit font-black">
              My Wholesale Orders ({orders.length})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={loadOrders}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Refresh status"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-[#18110F]">No wholesale orders yet</p>
              <p className="text-xs text-gray-500 mt-1">
                Add master boxes to your bag and place an order for Mandoli → {vendor?.area || 'Shahdara/Ghaziabad'} dispatch.
              </p>
            </div>
          ) : (
            orders.map((order) => {
              const isDelivered = order.delivery?.status === 'DELIVERED';
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-amber-900/15 p-4 shadow-xs space-y-3"
                >
                  {/* Top Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-amber-900/10">
                    <div>
                      <span className="text-xs font-outfit font-black text-[#8B001D]">
                        {order.id}
                      </span>
                      <span className="text-[11px] text-gray-500 ml-2">
                        {new Date(order.createdAt).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF4EB] text-[#8B001D] border border-[#F6D5DA]">
                        {order.paymentMethod === 'ONLINE' ? (
                          <CreditCard className="w-3 h-3" />
                        ) : (
                          <Banknote className="w-3 h-3" />
                        )}
                        {order.paymentMethod} · {order.paymentStatus}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          isDelivered
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {order.delivery?.status?.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Items & Amount */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="text-gray-700">
                      <span className="font-bold text-[#18110F]">{order.boxCount} Boxes</span>
                      {' · '}
                      <span>
                        {order.items.map((i) => `${i.name} (×${i.qty})`).join(', ')}
                      </span>
                    </div>
                    <div className="font-outfit font-black text-sm text-[#18110F]">
                      ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Porter Delivery Info */}
                  <div className="bg-[#FAF6EE] rounded-xl p-3 text-xs space-y-1.5 border border-amber-900/10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#18110F] flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-[#8B001D]" />
                        {order.delivery?.partner} · {order.delivery?.trackingId}
                      </span>
                      <span className="text-[11px] font-semibold text-gray-600">
                        {order.delivery?.vehicleType}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-600 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-[#8B001D] shrink-0" />
                      <span>
                        Mandoli Hub → {order.vendor?.shopName || order.delivery?.dropArea} ({order.delivery?.dropArea})
                      </span>
                    </div>
                    {order.delivery?.driverName && (
                      <div className="text-[11px] font-semibold text-emerald-800 flex items-center gap-1.5">
                        <Phone className="w-3 h-3 shrink-0" />
                        <span>
                          Rider: {order.delivery.driverName} · {order.delivery.driverPhone} ({order.delivery.vehicleNumber})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Webhook Status Timeline */}
                  <div className="space-y-1.5 pt-1">
                    {(order.timeline || []).map((step, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <div className="flex-1">
                          <span className="font-bold text-[#18110F]">{step.label}</span>
                          <span className="text-gray-500"> — {step.note}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          {new Date(step.timestamp).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Webhook Simulator Button for Testing */}
                  {!isDelivered && (
                    <div className="pt-2 border-t border-amber-900/10 flex justify-end">
                      <button
                        type="button"
                        disabled={advancingId === order.id}
                        onClick={() => handleSimulateWebhook(order.id)}
                        className="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#FAF4EB] hover:bg-[#F3E6D3] text-[#8B001D] border border-[#F6D5DA] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {advancingId === order.id ? 'Updating...' : 'Simulate Next Delivery Webhook →'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
