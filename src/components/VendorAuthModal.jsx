import React, { useState, useEffect } from 'react';
import { X, Phone, ShieldCheck, Store, MapPin, ArrowRight, CheckCircle2, LocateFixed } from 'lucide-react';
import { sendVendorOtp, verifyVendorOtp, updateVendorProfile } from '../utils/wholesaleApi';

export default function VendorAuthModal({ isOpen, onClose, initialVendor = null, onSuccess }) {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp' | 'profile'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationNote, setLocationNote] = useState('');
  const [error, setError] = useState('');

  const [profile, setProfile] = useState({
    shopName: '',
    ownerName: '',
    area: 'Shahdara',
    address: '',
    pincode: '',
    gstin: '',
    lat: null,
    lng: null
  });

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setLocationNote('');
    if (initialVendor?.phone) {
      setPhone(initialVendor.phone);
      setProfile({
        shopName: initialVendor.shopName || '',
        ownerName: initialVendor.ownerName || '',
        area: initialVendor.area || 'Shahdara',
        address: initialVendor.address || '',
        pincode: initialVendor.pincode || '',
        gstin: initialVendor.gstin || '',
        lat: initialVendor.lat || null,
        lng: initialVendor.lng || null
      });
      setStep('profile');
    } else {
      setStep('phone');
      setOtp('');
      setDemoOtp('');
    }
  }, [isOpen, initialVendor]);

  const detectAreaFromText = (text = '') => {
    const lower = text.toLowerCase();
    if (lower.includes('ghaziabad') || lower.includes('indirapuram') || lower.includes('vaishali') || lower.includes('loni')) {
      return 'Ghaziabad';
    }
    if (lower.includes('shahdara') || lower.includes('dilshad') || lower.includes('yamuna vihar') || lower.includes('mandoli')) {
      return 'Shahdara';
    }
    if (lower.includes('east delhi') || lower.includes('laxmi nagar') || lower.includes('preet vihar') || lower.includes('mayur vihar')) {
      return 'East Delhi';
    }
    return 'Other NCR';
  };

  const handleDetectLocation = () => {
    setError('');
    setLocationNote('');
    if (!navigator.geolocation) {
      setLocationNote('GPS not supported on this device — please type your shop address manually.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`
          );
          const data = await res.json();
          const addrText = data.display_name || '';
          const postcode = (data.address?.postcode || '').replace(/\D/g, '').slice(0, 6);
          const detectedArea = detectAreaFromText(addrText);

          setProfile((prev) => ({
            ...prev,
            address: addrText || prev.address,
            pincode: postcode || prev.pincode,
            area: detectedArea,
            lat,
            lng
          }));
          setLocationNote(`GPS pinned (${lat}, ${lng}) — verify or edit address below if needed.`);
        } catch {
          setProfile((prev) => ({ ...prev, lat, lng }));
          setLocationNote(`GPS pinned (${lat}, ${lng}) — please type your shop address manually.`);
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        setLocationNote('Location permission denied or unavailable — please fill your shop address manually below.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  if (!isOpen) return null;

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await sendVendorOtp(phone);
      setDemoOtp(res.demoOtp || '');
      setStep('otp');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await verifyVendorOtp(phone, otp);
      const v = res.vendor;
      if (!v.shopName || !v.address) {
        setProfile({
          shopName: v.shopName || '',
          ownerName: v.ownerName || '',
          area: v.area || 'Shahdara',
          address: v.address || '',
          pincode: v.pincode || '',
          gstin: v.gstin || ''
        });
        setStep('profile');
      } else {
        if (onSuccess) onSuccess(v);
        onClose();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setError('');
    if (!profile.shopName.trim() || !profile.address.trim()) {
      setError('Please enter your Shop Name and Delivery Address.');
      return;
    }
    setLoading(true);
    try {
      const res = await updateVendorProfile({ phone, ...profile });
      if (onSuccess) onSuccess(res.vendor);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vendor Login"
    >
      <div
        className="w-full max-w-md bg-[#FFFDF9] rounded-3xl border border-amber-900/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#8B001D] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-outfit font-bold uppercase tracking-widest text-amber-300 block">
              Mr. Sweet B2B Vendor Portal
            </span>
            <h2 className="text-lg font-outfit font-black">
              {step === 'phone' && 'Vendor Login via OTP'}
              {step === 'otp' && 'Verify Mobile Number'}
              {step === 'profile' && 'Shop & Delivery Details'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <p className="text-xs text-gray-600 leading-relaxed">
                Sign in with your registered wholesale mobile number for direct Mandoli factory pricing &amp; live Porter delivery tracking across Shahdara and Ghaziabad.
              </p>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                  Mobile Number
                </label>
                <div className="flex items-center border border-amber-900/20 rounded-xl bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#8B001D]/20">
                  <span className="px-3 py-2.5 bg-[#FAF4EB] text-xs font-bold text-[#8B001D] border-r border-amber-900/10 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" /> +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98XXXXXXXX"
                    className="w-full px-3 py-2.5 text-sm font-semibold text-[#18110F] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#8B001D] hover:bg-[#6E0016] text-white font-outfit font-bold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-60"
              >
                <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>
                  OTP sent to <strong>+91 {phone}</strong>
                  {demoOtp ? ` · Demo OTP: ${demoOtp}` : ''}
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                  Enter 6-Digit OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter OTP"
                  className="w-full px-4 py-2.5 text-center tracking-[0.4em] text-base font-black border border-amber-900/20 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#8B001D]/20"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="px-4 py-3 rounded-full border border-amber-900/20 text-xs font-bold text-gray-700 hover:bg-gray-50"
                >
                  Change No.
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#8B001D] hover:bg-[#6E0016] text-white font-outfit font-bold text-xs uppercase tracking-wider py-3 rounded-full shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>{loading ? 'Verifying...' : 'Verify & Continue'}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {step === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Shop / Firm Name *
                </label>
                <div className="flex items-center border border-amber-900/20 rounded-xl bg-white px-3">
                  <Store className="w-4 h-4 text-[#8B001D] mr-2 shrink-0" />
                  <input
                    type="text"
                    required
                    value={profile.shopName}
                    onChange={(e) => setProfile({ ...profile, shopName: e.target.value })}
                    placeholder="e.g. Gupta Confectionery & Mart"
                    className="w-full py-2 text-xs sm:text-sm font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                    Owner Name
                  </label>
                  <input
                    type="text"
                    value={profile.ownerName}
                    onChange={(e) => setProfile({ ...profile, ownerName: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-3 py-2 text-xs sm:text-sm font-semibold border border-amber-900/20 rounded-xl bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                    Delivery Zone *
                  </label>
                  <select
                    value={profile.area}
                    onChange={(e) => setProfile({ ...profile, area: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm font-semibold border border-amber-900/20 rounded-xl bg-white focus:outline-none"
                  >
                    <option value="Shahdara">Shahdara</option>
                    <option value="Ghaziabad">Ghaziabad</option>
                    <option value="East Delhi">East Delhi</option>
                    <option value="Other NCR">Other Delhi NCR</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600">
                    Full Shop Address *
                  </label>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={locating}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF4EB] hover:bg-[#F2E6D5] text-[#8B001D] border border-amber-900/15 text-[10.5px] font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    <LocateFixed className={`w-3 h-3 ${locating ? 'animate-spin' : ''}`} />
                    <span>{locating ? 'Detecting GPS...' : 'Use Current Location'}</span>
                  </button>
                </div>
                {locationNote && (
                  <p className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                    {locationNote}
                  </p>
                )}
                <div className="flex items-start border border-amber-900/20 rounded-xl bg-white px-3 py-2">
                  <MapPin className="w-4 h-4 text-[#8B001D] mr-2 mt-0.5 shrink-0" />
                  <textarea
                    rows={2}
                    required
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    placeholder="Or enter manually: Shop No, Street, Landmark (Shahdara / Ghaziabad)"
                    className="w-full text-xs sm:text-sm font-semibold focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={profile.pincode}
                    onChange={(e) => setProfile({ ...profile, pincode: e.target.value.replace(/\D/g, '') })}
                    placeholder="110032 / 201001"
                    className="w-full px-3 py-2 text-xs sm:text-sm font-semibold border border-amber-900/20 rounded-xl bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                    GSTIN (Optional)
                  </label>
                  <input
                    type="text"
                    value={profile.gstin}
                    onChange={(e) => setProfile({ ...profile, gstin: e.target.value.toUpperCase() })}
                    placeholder="07XXXXX..."
                    className="w-full px-3 py-2 text-xs sm:text-sm font-semibold border border-amber-900/20 rounded-xl bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 bg-[#8B001D] hover:bg-[#6E0016] text-white font-outfit font-bold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{loading ? 'Saving...' : 'Save & Start Ordering'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
