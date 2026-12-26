import React, { useState } from 'react';
import { Menu, X, Phone, Mail, ChevronRight, Calendar, ShoppingBag, User, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SocialHubDropdown from './SocialHubDropdown';

export default function Navbar({
  activePage = 'home',
  activeSection = 'home',
  onNavigate,
  onNavigateSection,
  onOpenInquire,
  onOpenCart,
  cartItemCount = 0,
  vendor = null,
  onOpenVendorAuth,
  onOpenOrders,
  isApk = false
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home', action: 'page' },
    { name: 'About', id: 'about', action: 'page' },
    { name: 'Product', id: 'products', action: 'page' },
    { name: 'Events', id: 'events', action: 'page', icon: Calendar },
    { name: 'Contact', id: 'contact', action: 'page' },
  ];

  const handleLinkClick = (e, item) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(item.id);
    }
  };

  // Determine which navigation item is currently active
  const isItemActive = (item) => {
    return activePage === item.id;
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-soft bg-[#FFFDF9]/95 backdrop-blur-md transition-all duration-300">
      {/* 1. TOP ANNOUNCEMENT BAR (Hidden on compact mobile app view) */}
      <div className="hidden sm:block bg-[#7B0D1E] text-white py-2 sm:py-2.5 px-3 sm:px-6 text-[10px] sm:text-[11.5px] md:text-xs font-bold tracking-wider uppercase border-b border-[#5A0614] relative z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2.5 text-center leading-tight flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-white/95 shrink-0">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] border border-emerald-400 bg-white/10 flex items-center justify-center shrink-0" title="100% Vegetarian Confectionery">
              <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="tracking-wide">100% VEGETARIAN</span>
          </span>

          <span className="text-amber-300 font-bold">•</span>

          <span className="tracking-wide text-amber-300 font-extrabold">★ 100% PREMIUM QUALITY PRODUCTS</span>

          <span className="text-amber-300 font-bold">•</span>

          <span className="tracking-wide text-white/95">PAN-INDIA DISTRIBUTION</span>

          <span className="text-amber-300 font-bold">•</span>

          <span className="tracking-wide text-white/95">SWISS-GRADE CONCHED QUALITY</span>
        </div>
      </div>

      {/* 2. MAIN HEADER BAR */}
      <div className="w-full border-b border-[#EFE8DA] bg-[#FFFDF9]/98">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4.5 md:py-5 flex items-center justify-between gap-3 lg:gap-5">
          {/* LEFT: Logo */}
          <button
            onClick={(e) => handleLinkClick(e, { id: 'home', action: 'page' })}
            className="flex items-center group focus:outline-none shrink-0 cursor-pointer select-none"
            aria-label="Mr. Sweet Home"
          >
            <img
              src="/mr_sweet_logo.svg"
              alt="Mr. Sweet Logo"
              className="h-10 sm:h-12 md:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-2xs"
            />
          </button>

          {/* CENTER: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2.5">
            {navItems.map((item) => {
              const active = isItemActive(item);
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={`text-sm xl:text-[15px] font-bold tracking-tight transition-all duration-200 px-4 xl:px-5 py-2 xl:py-2.5 rounded-full whitespace-nowrap cursor-pointer select-none border flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#FDF2F4] text-[#E11D48] border-[#FCE2E6] shadow-xs'
                      : 'text-[#18110F] hover:text-[#E11D48] hover:bg-[#FDF2F4] border-transparent hover:border-[#FCE2E6]'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                  <span>{item.name}</span>
                </button>
              );
            })}

            {/* Social Hub Dropdown (matches official channels style) */}
            <div className="ml-1 xl:ml-1.5">
              <SocialHubDropdown align="left" />
            </div>
          </nav>

          {/* RIGHT: Vendor Account, Orders, Bag & Enquire */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Vendor Login / Profile (APK only) */}
            {isApk && (
              <button
                onClick={onOpenVendorAuth}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FAF4EA] hover:bg-[#F3E6D3] text-[#8B001D] border border-amber-900/15 text-xs font-bold transition-all cursor-pointer"
                title={vendor?.shopName || 'Vendor Login'}
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[100px] truncate">
                  {vendor?.shopName || (vendor?.phone ? `+91 ${vendor.phone}` : 'Vendor Login')}
                </span>
              </button>
            )}

            {/* Orders & Tracking */}
            <button
              onClick={() => onNavigate('orders')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                activePage === 'orders'
                  ? 'bg-[#FDF2F4] text-[#E11D48] border-[#FCE2E6]'
                  : 'bg-white hover:bg-[#FAF6EE] text-[#18110F] border-amber-900/15'
              }`}
              title="Track Mandoli Orders"
            >
              <Package className="w-3.5 h-3.5 text-[#8B001D]" />
              <span>Orders</span>
            </button>

            {/* Wholesale Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF4EA] hover:bg-[#F3E6D3] text-[#8B001D] border border-amber-900/15 text-xs font-bold transition-all cursor-pointer"
              aria-label="Open Wholesale Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag</span>
              {cartItemCount > 0 && (
                <span className="bg-[#8B001D] text-white text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Enquire Now Button */}
            <button
              onClick={onOpenInquire}
              className="bg-[#8B001D] hover:bg-[#720617] active:scale-95 text-white text-xs xl:text-[13px] font-bold px-4 xl:px-5 py-2.5 rounded-full shadow-md shadow-red-950/15 hover:shadow-lg transition-all flex items-center gap-1.5 border border-red-400/30 cursor-pointer uppercase tracking-wider"
            >
              <Mail className="w-4 h-4 text-amber-300" />
              <span>Enquire</span>
            </button>
          </div>

          {/* MOBILE CONTROLS (Right side on mobile) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            {/* Tablet/Medium screen Social Hub Trigger */}
            <div className="hidden sm:block">
              <SocialHubDropdown align="right" />
            </div>

            {/* Mobile Vendor Login Icon (APK only) */}
            {isApk && (
              <button
                onClick={onOpenVendorAuth}
                className="p-1.5 sm:p-2 rounded-full bg-[#FAF6EE] text-[#8B001D] border border-amber-900/10 flex items-center justify-center active:scale-95 transition-transform"
                title={vendor?.shopName || 'Vendor Login'}
                aria-label="Vendor Login"
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8B001D]" />
              </button>
            )}

            {/* Mobile Orders Icon */}
            <button
              onClick={onOpenOrders}
              className="p-1.5 sm:p-2 rounded-full bg-[#FAF6EE] text-[#8B001D] border border-amber-900/10 flex items-center justify-center active:scale-95 transition-transform"
              title="My Orders & Tracking"
              aria-label="My Orders"
            >
              <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8B001D]" />
            </button>

            {/* Mobile Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative bg-[#8B001D] hover:bg-[#720617] text-white px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full shadow-xs text-[10px] sm:text-xs font-outfit font-extrabold flex items-center gap-1 cursor-pointer active:scale-95 transition-transform uppercase tracking-wider"
              aria-label="Open Wholesale Bag"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
              <span>{cartItemCount > 0 ? cartItemCount : 'Bag'}</span>
            </button>


            {/* Hamburger Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-full bg-[#FAF6EE] hover:bg-[#F3EAD8] border border-amber-900/15 text-[#18110F] focus:outline-none active:scale-95 transition-transform cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#8B001D]" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-[#18110F]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE ANIMATED DRAWER MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-[#FFFDF9] border-b border-[#EFE8DA] px-4 pt-3 pb-6 shadow-2xl overflow-hidden text-[#18110F]"
          >
            {/* Header in Drawer */}
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-amber-900/10 max-w-lg mx-auto">
              <div className="flex items-center">
                <img
                  src="/mr_sweet_logo.svg"
                  alt="Mr. Sweet"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full text-[9px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                100% Veg
              </span>
            </div>

            {/* Navigation Links with Subtle Cream/Red Active Pill */}
            <div className="flex flex-col gap-1.5 mb-4 max-w-lg mx-auto">
              {navItems.map((item) => {
                const active = isItemActive(item);
                return (
                  <button
                    key={item.id}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-full text-left text-xs sm:text-sm font-outfit font-extrabold tracking-tight transition-all cursor-pointer group border ${
                      active
                        ? 'bg-[#FDF2F4] text-[#E11D48] border-[#FCE2E6] shadow-xs'
                        : 'text-[#18110F] hover:text-[#E11D48] hover:bg-[#FDF2F4] border-transparent hover:border-[#FCE2E6]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          active ? 'bg-[#E11D48]' : 'bg-transparent'
                        }`}
                      />
                      {item.icon && <item.icon className="w-3.5 h-3.5 shrink-0" />}
                      <span>{item.name}</span>
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                        active ? 'text-[#E11D48]' : 'text-gray-400 group-hover:text-[#E11D48]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Social Hub Section in Mobile Drawer */}
            <div className="max-w-lg mx-auto mb-3.5">
              <SocialHubDropdown variant="mobile-inline" onItemClick={() => setMobileMenuOpen(false)} />
            </div>

            {/* Quick Hotline & Contact Strip */}
            <div className="max-w-lg mx-auto pt-3 pb-3 border-t border-amber-900/10 flex items-center justify-between text-xs font-outfit font-bold">
              <a
                href="tel:+919350060606"
                className="hover:text-[#8B001D] text-[#18110F] flex items-center gap-2 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-[#FAF4EA] text-[#8B001D] flex items-center justify-center border border-amber-200/80">
                  <Phone className="w-3 h-3 text-[#8B001D]" />
                </div>
                <div>
                  <span className="text-[9px] text-gray-500 uppercase block font-semibold leading-none">PHONE</span>
                  <span className="text-xs font-bold">+91 93500 60606</span>
                </div>
              </a>
            </div>

            {/* Primary Mobile CTA Button */}
            <div className="pt-1 max-w-lg mx-auto">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquire();
                }}
                className="w-full bg-[#8B001D] hover:bg-[#720617] active:scale-95 text-white py-3 rounded-full text-xs font-outfit font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-red-950/15 transition-all cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <span>Enquire Now (Wholesale &amp; Retail)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
