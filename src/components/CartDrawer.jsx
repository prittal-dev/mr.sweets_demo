import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Truck,
  CreditCard,
  Banknote,
  FileText,
  UserCheck
} from 'lucide-react';
import { getProductImage, handleImageError } from '../utils/imageUrl';
import {
  getLocalDeliveryQuote,
  createRazorpayOrder,
  placeWholesaleOrder,
  FREE_DELIVERY_MOV
} from '../utils/wholesaleApi';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  vendor,
  onRequireVendorAuth,
  onOrderPlaced,
  isApk = false
}) {
  const [paymentMethod, setPaymentMethod] = useState('COD'); // 'ONLINE' | 'COD' | 'BILL_TO_BILL'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setError('');
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const getUnitPrice = (item) => Number(item.boxMrp || item.kcPrice || 150);
  const totalBoxCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const subtotal = cartItems.reduce((acc, item) => acc + getUnitPrice(item) * (item.quantity || 1), 0);
  const area = vendor?.area || 'Shahdara';
  const quote = getLocalDeliveryQuote(area, totalBoxCount, subtotal);
  const totalAmount = subtotal + quote.vendorDeliveryFee;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_MOV - subtotal);

  const handlePlaceOrder = async () => {
    if (!vendor?.phone || !vendor?.address) {
      if (onRequireVendorAuth) onRequireVendorAuth();
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      let paymentMeta = {};
      if (paymentMethod === 'ONLINE') {
        const rzp = await createRazorpayOrder(totalAmount);
        paymentMeta = {
          gateway: 'Razorpay',
          razorpayOrderId: rzp.razorpayOrder?.id,
          mode: rzp.mode,
          verified: true
        };
      }

      const itemsPayload = cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        qty: item.quantity || 1,
        unitPrice: getUnitPrice(item),
        format: item.format || 'Master Box'
      }));

      const res = await placeWholesaleOrder({
        vendor,
        items: itemsPayload,
        paymentMethod,
        paymentMeta
      });

      if (onClearCart) onClearCart();
      if (onOrderPlaced) onOrderPlaced(res.order);
    } catch (err) {
      setError(err.message || 'Failed to place wholesale order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-hidden bg-black/60 overscroll-contain"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Wholesale Order Bag"
        >
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10" onClick={(e) => e.stopPropagation()}>
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="w-screen max-w-md bg-white border-l border-red-100 shadow-2xl flex flex-col justify-between"
            >
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 border-b border-red-100 bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C8102E]" />
              <h2 className="text-sm sm:text-base font-extrabold text-[#111827] uppercase tracking-wider">
                Wholesale Bag ({totalBoxCount} Boxes)
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="p-2 rounded-full text-gray-400 hover:text-[#C8102E] hover:bg-red-50 transition-all focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mandoli Delivery Incentive Banner */}
          <div className="bg-[#9B0B21] text-white px-4 sm:px-5 py-2.5 text-[11px] font-semibold flex items-center gap-2">
            <Truck className="w-4 h-4 text-amber-300 shrink-0" />
            {remainingForFreeDelivery > 0 ? (
              <span className="text-amber-100">
                Add <strong>₹{remainingForFreeDelivery.toLocaleString('en-IN')}</strong> more for FREE Mandoli → {area} Porter delivery!
              </span>
            ) : (
              <span className="text-emerald-200">
                FREE Mandoli → {area} Porter Delivery unlocked ({quote.vehicleType})
              </span>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 overscroll-contain">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm font-bold text-[#111827]">Your wholesale bag is empty</p>
                <p className="text-xs text-gray-500 mt-1">Tap &ldquo;Add Box&rdquo; on any product to build your order.</p>
              </div>
            ) : (
              cartItems.map((item) => {
                const unitPrice = getUnitPrice(item);
                const qty = item.quantity || 1;
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-red-100 p-3 rounded-2xl flex gap-3 shadow-xs"
                  >
                    <img
                      src={getProductImage(item.image)}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                      decoding="async"
                      onError={(e) => handleImageError(e, item.image)}
                    />
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-[#111827] leading-tight truncate">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-gray-400 hover:text-red-600 p-0.5 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-500">
                          ₹{unitPrice}/box · {item.format || item.packing || 'Master Box'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs font-black text-[#8B001D]">
                          ₹{(unitPrice * qty).toLocaleString('en-IN')}
                        </span>
                        <div className="flex items-center border border-red-100 rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-[#111827]">
                          <button
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, qty - 1))}
                            aria-label="Decrease quantity"
                            className="px-1.5 text-gray-600 hover:text-[#C8102E]"
                          >
                            -
                          </button>
                          <span className="px-2">{qty}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, qty + 1)}
                            aria-label="Increase quantity"
                            className="px-1.5 text-gray-600 hover:text-[#C8102E]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Drawer Footer & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-red-100 bg-[#FFFDF9] space-y-3">
              {/* Vendor Status Strip (APK only) */}
              {isApk && (
                <div className="flex items-center justify-between text-[11px] bg-[#FAF4EB] px-3 py-2 rounded-xl border border-amber-900/10">
                  {vendor?.phone ? (
                    <>
                      <span className="font-bold text-[#18110F] flex items-center gap-1.5 truncate">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {vendor.shopName || `+91 ${vendor.phone}`} ({area})
                      </span>
                      <button
                        type="button"
                        onClick={onRequireVendorAuth}
                        className="text-[#8B001D] font-bold underline shrink-0 ml-2"
                      >
                        Edit
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="text-gray-600 font-semibold">Login required to dispatch order</span>
                      <button
                        type="button"
                        onClick={onRequireVendorAuth}
                        className="text-[#8B001D] font-extrabold underline shrink-0 ml-2"
                      >
                        Vendor Login
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Payment Method Selector */}
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'ONLINE', label: 'UPI / Online', icon: CreditCard },
                    { id: 'COD', label: 'Cash (COD)', icon: Banknote },
                    { id: 'BILL_TO_BILL', label: 'Bill-to-Bill', icon: FileText }
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`py-2 px-1.5 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          active
                            ? 'bg-[#8B001D] text-white border-[#8B001D] shadow-xs'
                            : 'bg-white text-gray-700 border-amber-900/15 hover:bg-[#FAF4EB]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{pm.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Order Summary Breakdown */}
              <div className="space-y-1 text-xs text-gray-600 pt-2 border-t border-red-100">
                <div className="flex justify-between">
                  <span>Boxes Subtotal ({totalBoxCount} boxes)</span>
                  <span className="font-bold text-[#111827]">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Porter Delivery ({area})</span>
                  <span className="font-bold text-emerald-700">
                    {quote.vendorDeliveryFee === 0 ? 'FREE' : `₹${quote.vendorDeliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#111827] pt-1.5 border-t border-red-100">
                  <span>Payable Total</span>
                  <span className="text-[#8B001D]">₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={submitting}
                className="w-full bg-[#8B001D] text-white hover:bg-[#6E0016] transition-all py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {!vendor?.phone
                    ? 'LOGIN & PLACE ORDER'
                    : submitting
                    ? 'PLACING ORDER...'
                    : paymentMethod === 'ONLINE'
                    ? `PAY ₹${totalAmount.toLocaleString('en-IN')} & DISPATCH`
                    : `PLACE ${paymentMethod === 'COD' ? 'CASH' : 'BILL-TO-BILL'} ORDER`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
