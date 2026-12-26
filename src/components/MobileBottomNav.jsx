import React from 'react';
import { motion } from 'framer-motion';
import { Home, LayoutGrid, Package, ShoppingBag, User } from 'lucide-react';

export default function MobileBottomNav({
  activePage,
  onNavigate,
  onOpenOrders,
  onOpenCart,
  onOpenVendorAuth,
  cartItemCount = 0,
  vendor = null,
  isApk = false
}) {
  const tabs = [
    ...(!isApk
      ? [
          {
            id: 'home',
            label: 'Home',
            icon: Home,
            active: activePage === 'home',
            onClick: () => onNavigate('home')
          }
        ]
      : []),
    {
      id: 'products',
      label: 'Catalog',
      icon: LayoutGrid,
      active: activePage === 'products' || (isApk && activePage === 'home'),
      onClick: () => onNavigate(isApk ? 'home' : 'products')
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: Package,
      active: activePage === 'orders',
      onClick: () => onNavigate('orders')
    },
    {
      id: 'bag',
      label: 'Bag',
      icon: ShoppingBag,
      active: false,
      badge: cartItemCount,
      onClick: onOpenCart
    },
    ...(isApk
      ? [
          {
            id: 'account',
            label: vendor?.phone ? 'Shop' : 'Login',
            icon: User,
            active: false,
            online: Boolean(vendor?.phone),
            onClick: onOpenVendorAuth
          }
        ]
      : [])
  ];

  return (
    <nav
      aria-label="Android Bottom Navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-amber-900/15 shadow-[0_-4px_18px_rgba(24,17,15,0.10)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-[66px] max-w-lg mx-auto px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={tab.onClick}
              className={`relative flex flex-col items-center justify-center gap-1 rounded-xl my-1 transition-colors cursor-pointer ${
                tab.active ? 'text-[#8B001D] bg-[#FDF2F4]' : 'text-gray-700 hover:text-[#8B001D]'
              }`}
            >
              {tab.active && (
                <motion.span
                  layoutId="bottomNavIndicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute top-0 w-9 h-1 rounded-b-full bg-[#8B001D]"
                />
              )}
              <div className="relative">
                <Icon className={`w-[22px] h-[22px] ${tab.active ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
                {tab.badge > 0 && (
                  <motion.span
                    key={tab.badge}
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="absolute -top-1.5 -right-2.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#8B001D] text-white text-[10px] font-black flex items-center justify-center shadow-xs"
                  >
                    {tab.badge}
                  </motion.span>
                )}
                {tab.online && (
                  <span className="absolute -top-0.5 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                )}
              </div>
              <span className={`text-[11.5px] font-outfit leading-none ${tab.active ? 'font-black' : 'font-bold'}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
