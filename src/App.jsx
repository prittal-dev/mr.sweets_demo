import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroBannerSlider from './components/HeroBannerSlider';
import Hero from './components/Hero';
import MarqueeBanner from './components/MarqueeBanner';
import DualTickerBanner from './components/DualTickerBanner';
import CraftBanner from './components/CraftBanner';
import IconicCatalog from './components/IconicCatalog';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsSection from './components/TestimonialsSection';
import EventsSection from './components/EventsSection';
import ContactCTA from './components/ContactCTA';
import ContactSection from './components/ContactSection';
import ProductQuickViewModal from './components/ProductQuickViewModal';
import LeadGenModal from './components/LeadGenModal';
import CartDrawer from './components/CartDrawer';
import VendorAuthModal from './components/VendorAuthModal';
import OrdersPage from './components/OrdersPage';
import MobileBottomNav from './components/MobileBottomNav';
import { getSavedVendorSession } from './utils/wholesaleApi';
import Footer from './components/Footer';
import NotFoundPage from './components/NotFoundPage';
import StatCardsSection from './components/StatCardsSection';
import { lockBodyScroll, unlockBodyScroll } from './utils/scrollLock';
import Lenis from 'lenis';

const sectionIdMap = {
  home: 'atelier-hero',
  about: 'about',
  products: 'products',
  events: 'events',
  'why-choose': 'why-choose',
  contact: 'contact'
};

const isApkAppMode = () => {
  if (typeof window === 'undefined') return false;
  if (window.Capacitor?.isNativePlatform?.()) return true;
  return new URLSearchParams(window.location.search).get('app') === '1';
};

const getPageFromUrl = () => {
  const path = window.location.pathname.replace(/^\//, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const validPages = ['about', 'products', 'events', 'contact', 'orders'];
  if (path === '404' || hash === '404') return '404';
  if (validPages.includes(path)) return path;
  if (validPages.includes(hash)) return hash;
  if (path && path !== '' && path !== 'home' && path !== 'index.html') {
    return '404';
  }
  return 'home';
};

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromUrl);
  const [activeSection, setActiveSection] = useState('home');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const lenisRef = React.useRef(null);

  // Initialize Lenis Smooth Scrolling
  React.useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete window.lenis;
    };
  }, []);
  React.useEffect(() => {
    const handleUrlChange = () => {
      setActivePage(getPageFromUrl());
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  // ScrollSpy to track active section while scrolling according to website
  React.useEffect(() => {
    if (activePage !== 'home') return;

    const sections = [
      { id: 'atelier-hero', name: 'home' },
      { id: 'products', name: 'products' },
      { id: 'why-choose', name: 'why-choose' },
      { id: 'events', name: 'events' },
      { id: 'testimonials', name: 'testimonials' },
      { id: 'contact', name: 'contact' },
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i].name);
            return;
          }
        }
      }
      setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  // Handle initial hash scrolling on mount or hashchange
  React.useEffect(() => {
    const handleInitialHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      if (hash && sectionIdMap[hash] && activePage === 'home') {
        setTimeout(() => {
          const targetId = sectionIdMap[hash];
          if (lenisRef.current) {
            lenisRef.current.scrollTo(`#${targetId}`, { offset: -70, duration: 1.2 });
          } else {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 200);
      }
    };

    handleInitialHash();
    window.addEventListener('hashchange', handleInitialHash);
    return () => window.removeEventListener('hashchange', handleInitialHash);
  }, [activePage]);

  // Cart Drawer State with default initial items
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  // Lead Generation System Modal State
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [leadModalTab, setLeadModalTab] = useState('product'); // 'product' | 'wholesale' | 'giftbox'
  const [prefilledProduct, setPrefilledProduct] = useState(null);

  // Vendor App Auth State
  const [vendor, setVendor] = useState(() => getSavedVendorSession()?.vendor || null);
  const [isVendorAuthOpen, setIsVendorAuthOpen] = useState(false);
  const isApk = isApkAppMode();

  // Lock background body scroll whenever any modal is open & pause Lenis
  React.useEffect(() => {
    const isAnyModalOpen =
      isLeadModalOpen || isCartOpen || !!quickViewProduct || isVendorAuthOpen;
    if (lenisRef.current) {
      if (isAnyModalOpen) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
    if (isAnyModalOpen) {
      lockBodyScroll();
      return () => {
        unlockBodyScroll();
        if (lenisRef.current) {
          lenisRef.current.start();
        }
      };
    }
  }, [isLeadModalOpen, isCartOpen, quickViewProduct, isVendorAuthOpen]);

  const handleNavigate = (pageId) => {
    const validPages = ['home', 'about', 'products', 'events', 'contact', 'orders', '404'];
    const targetPage = validPages.includes(pageId) ? pageId : '404';

    if (targetPage === activePage) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    setActivePage(targetPage);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    if (targetPage === 'home') {
      window.history.pushState({}, '', '/');
    } else {
      window.history.pushState({}, '', `/${targetPage}`);
    }
  };

  const openLeadModal = (tab = 'product', product = null) => {
    setLeadModalTab(tab);
    setPrefilledProduct(product);
    setIsLeadModalOpen(true);
  };

  const handleAddToCart = (item) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === item.id);
      if (existing) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderPlaced = () => {
    setIsCartOpen(false);
    handleNavigate('orders');
  };

  const handleDownloadCatalog = () => {
    const link = document.createElement('a');
    link.href = '/Mr sweets banner .pdf';
    link.download = 'Mr_Sweet_Price_List_2026.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (id) => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(`#${id}`, { offset: -70, duration: 1.2 });
        } else {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(`#${id}`, { offset: -70, duration: 1.2 });
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);

    // If on home page, scroll down smoothly to the products section directly beneath CraftBanner
    if (activePage === 'home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo('#products', { offset: -70, duration: 0.8 });
      } else {
        const el = document.getElementById('products');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    // If on another page (e.g. about or contact), navigate to the dedicated products page
    if (activePage !== 'products') {
      handleNavigate('products');
      setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo('#products', { offset: -70, duration: 0.8 });
        } else {
          const el = document.getElementById('products');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 150);
    }
  };

  const cartItemCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#18110F] flex flex-col font-sans pb-16 lg:pb-0">
      {/* Navbar */}
      <Navbar
        activePage={activePage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onNavigateSection={scrollToSection}
        onOpenInquire={() => openLeadModal('wholesale')}
        onOpenCart={() => setIsCartOpen(true)}
        cartItemCount={cartItemCount}
        vendor={vendor}
        onOpenVendorAuth={() => setIsVendorAuthOpen(true)}
        onOpenOrders={() => handleNavigate('orders')}
        isApk={isApk}
      />

      {/* Main Content Sections with Smooth Page Switch Transition */}
      <main className="flex-grow">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex flex-col"
          >
            {/* Page Title Header Banner for Sub-Pages */}
            {activePage !== 'home' && activePage !== '404' && (
              <div className="bg-[#8B001D] text-white py-2 sm:py-2.5 md:py-3 px-3.5 sm:px-6 lg:px-8 border-b border-[#5A0614] shadow-xs relative overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-3 relative z-10">
                  <div className="min-w-0 pr-2">
                    <div className="text-[9px] sm:text-[11px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5 truncate">
                      <button onClick={() => handleNavigate('home')} className="hover:underline text-amber-100/90 cursor-pointer">Home</button>
                      <span className="text-white/60">/</span>
                      <span className="capitalize font-bold text-white">
                        {activePage === 'about' ? 'About Us' : activePage === 'products' ? 'Products' : activePage === 'events' ? 'Events' : activePage === 'contact' ? 'Contact' : activePage === 'orders' ? 'My Orders' : activePage}
                      </span>
                    </div>
                    <h1 className="text-xs sm:text-base md:text-lg font-bold text-white tracking-tight leading-snug truncate">
                      {activePage === 'about' && 'About Us — Heritage'}
                      {activePage === 'products' && 'Product Portfolio'}
                      {activePage === 'events' && 'Exhibitions & Live Event Showcase'}
                      {activePage === 'contact' && 'Contact Us — Inquiries'}
                      {activePage === 'orders' && 'Wholesale Orders & Live Delivery Tracking'}
                    </h1>
                  </div>

                  <button
                    onClick={() => handleNavigate('home')}
                    className="bg-white/15 hover:bg-white/25 active:scale-95 text-white text-[10px] sm:text-xs font-bold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-white/25 transition-all flex items-center gap-1 shadow-xs cursor-pointer shrink-0"
                    aria-label="Back to Home"
                  >
                    <span>← Back</span>
                    <span className="hidden sm:inline">to Home</span>
                  </button>
                </div>
              </div>
            )}

            {/* 1. Full Home Experience (Sober Catalog-Only in Android APK) */}
            {activePage === 'home' && (
              isApk ? (
                <IconicCatalog
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  onEnquire={(product) => openLeadModal('product', product)}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveFromCart={handleRemoveFromCart}
                  cartItems={cartItems}
                  onQuickView={(product) => setQuickViewProduct(product)}
                  forceFullView={true}
                />
              ) : (
                <>
                  {/* 5-Banner Autoscroll Slider (Uncropped & 3-sec interval) */}
                  <HeroBannerSlider />
                  {/* Atelier Hero Section */}
                  <Hero
                    onExploreCatalog={() => handleNavigate('products')}
                    onRequestQuote={() => openLeadModal('wholesale')}
                    onAboutClick={() => handleNavigate('about')}
                  />
                  {/* Strong B2B / Pan-India Distribution Section Immediately After Hero */}
                  <StatCardsSection
                    onOpenInquire={() => openLeadModal('wholesale')}
                  />
                  <DualTickerBanner />
                  <CraftBanner
                    selectedCategory={selectedCategory}
                    onSelectCategory={handleSelectCategory}
                  />
                  <IconicCatalog
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    onEnquire={(product) => openLeadModal('product', product)}
                    onAddToCart={handleAddToCart}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveFromCart={handleRemoveFromCart}
                    cartItems={cartItems}
                    onQuickView={(product) => setQuickViewProduct(product)}
                  />
                  <MarqueeBanner theme="crimson" />
                  <AboutUs onOpenInquire={() => openLeadModal('wholesale')} />
                  <WhyChooseUs onOpenInquire={() => openLeadModal('wholesale')} />
                  <EventsSection onOpenInquire={() => openLeadModal('wholesale')} />
                  <TestimonialsSection />
                  <ContactSection onNavigate={handleNavigate} />
                  <ContactCTA onOpenInquire={() => openLeadModal('wholesale')} />
                </>
              )
            )}

            {/* 2. Dedicated About Us Page */}
            {activePage === 'about' && (
              <>
                <AboutUs onOpenInquire={() => openLeadModal('wholesale')} />
                <MarqueeBanner theme="dark" />
                <WhyChooseUs onOpenInquire={() => openLeadModal('wholesale')} />
                <CraftBanner
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                />
                <TestimonialsSection />
                <ContactCTA onOpenInquire={() => openLeadModal('wholesale')} />
              </>
            )}

            {/* 3. Dedicated Products Page */}
            {activePage === 'products' && (
              <>
                <IconicCatalog
                  selectedCategory={selectedCategory}
                  onSelectCategory={handleSelectCategory}
                  onEnquire={(product) => openLeadModal('product', product)}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveFromCart={handleRemoveFromCart}
                  cartItems={cartItems}
                  onQuickView={(product) => setQuickViewProduct(product)}
                  forceFullView={true}
                />
                {!isApk && (
                  <>
                    <MarqueeBanner theme="dark" />
                    <ContactCTA onOpenInquire={() => openLeadModal('wholesale')} />
                  </>
                )}
              </>
            )}

            {/* 4. Dedicated Events Showcase Page */}
            {activePage === 'events' && (
              <>
                <EventsSection onOpenInquire={() => openLeadModal('wholesale')} />
                <MarqueeBanner theme="dark" />
                <TestimonialsSection />
                <ContactCTA onOpenInquire={() => openLeadModal('wholesale')} />
              </>
            )}

            {/* 7. Dedicated Contact Us Page */}
            {activePage === 'contact' && (
              <>
                <ContactSection isCompact={false} />
                <ContactCTA onOpenInquire={() => openLeadModal('wholesale')} />
              </>
            )}

            {/* 8. Dedicated Wholesale Orders & Delivery Tracking Page */}
            {activePage === 'orders' && (
              <OrdersPage
                vendor={vendor}
                onNavigate={handleNavigate}
                onOpenVendorAuth={() => setIsVendorAuthOpen(true)}
                isApk={isApk}
              />
            )}

            {/* 8. Dedicated 404 Page Not Found */}
            {activePage === '404' && (
              <NotFoundPage
                onNavigate={handleNavigate}
                onOpenInquire={() => openLeadModal('wholesale')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        onOpenInquire={() => openLeadModal('wholesale')}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
      />

      {/* Cart Drawer Modal */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        vendor={vendor}
        onRequireVendorAuth={() => setIsVendorAuthOpen(true)}
        onOrderPlaced={handleOrderPlaced}
        isApk={isApk}
      />

      {/* Vendor OTP Login & Shop Profile Modal */}
      <VendorAuthModal
        isOpen={isVendorAuthOpen}
        onClose={() => setIsVendorAuthOpen(false)}
        initialVendor={vendor}
        onSuccess={(v) => setVendor(v)}
      />

      {/* Android App Bottom Navigation Bar */}
      <MobileBottomNav
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenOrders={() => handleNavigate('orders')}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenVendorAuth={() => setIsVendorAuthOpen(true)}
        cartItemCount={cartItemCount}
        vendor={vendor}
        isApk={isApk}
      />

      {/* Lead Generation & Quick View Modals */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenInquire={(product) => openLeadModal('product', product)}
        onAddToCart={handleAddToCart}
      />

      <LeadGenModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        initialTab={leadModalTab}
        prefilledProduct={prefilledProduct}
      />
    </div>
  );
}



