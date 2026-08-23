import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  Menu, 
  X, 
  Sparkles, 
  Calendar,
  Flame,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { 
    currentPage, 
    navigate, 
    cart, 
    setIsCartOpen, 
    setIsSearchOpen, 
    wishlist, 
    currency, 
    setCurrency 
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Shop', page: 'shop' },
    { label: 'Workshops', page: 'workshops', badge: 'BOOKING' },
    { label: 'About', page: 'about' },
    { label: 'Journal', page: 'journal' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar (matching Lucky Charm Copy Deck) */}
      <div 
        onClick={() => navigate('shop')}
        className="cursor-pointer bg-[#FA7B93] text-white py-2 px-4 text-xs sm:text-sm font-bold tracking-wider overflow-hidden border-b-2 border-[#3D2B28] shadow-xs"
      >
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
          <span className="flex items-center gap-1.5 font-bold tracking-wider text-[11px] sm:text-xs uppercase">
            ✦ NEW DROP ✦ Freshly made ceramics are here — shop the latest Lucky Charms →
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 text-white/95 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" /> CLAY CLUB IS OPEN ✦ Book your next pottery session →
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            MADE BY HAND · <span className="bg-white text-[#FA7B93] px-2 py-0.5 rounded-full font-mono text-[11px] font-black">MADE TO MAKE YOU SMILE</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 font-bold tracking-wider text-[11px] sm:text-xs uppercase">
            ✦ NEW DROP ✦ Freshly made ceramics are here — shop the latest Lucky Charms →
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 text-white/95 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F9D342]" /> CLAY CLUB IS OPEN ✦ Book your next pottery session →
          </span>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#FFF7F6]/95 backdrop-blur-md py-2.5 shadow-sm border-b-2 border-[#3D2B28]/15' 
            : 'bg-[#FFF7F6] py-3.5 border-b-2 border-[#3D2B28]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-full border-2 border-[#3D2B28] bg-[#FBE174] text-[#3D2B28] hover:bg-[#FFAAA6] hover:text-white transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Lucky Charm 4-Leaf Clover Logo */}
            <div 
              onClick={() => navigate('home')}
              className="cursor-pointer flex items-center gap-2.5 select-none group"
            >
              {/* Cute Lucky Four-Leaf Clover SVG Logo icon */}
              <div className="relative w-10 h-10 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <svg viewBox="0 0 100 100" className="w-10 h-10 drop-shadow-[2px_2px_0px_#3D2B28]">
                  {/* Clover Stem (behind leaves) */}
                  <path 
                    d="M 50 48 Q 48 76 66 92" 
                    stroke="#3D2B28" 
                    strokeWidth="6" 
                    strokeLinecap="round" 
                    fill="none" 
                  />
                  <path 
                    d="M 50 48 Q 48 76 66 92" 
                    stroke="#7BC88F" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                    fill="none" 
                  />

                  {/* Leaf 1: Top (Heart-shaped clover leaflet) */}
                  <g>
                    <path 
                      d="M 50 46 C 42 38 31 30 31 18 C 31 8 41 6 50 16 C 59 6 69 8 69 18 C 69 30 58 38 50 46 Z" 
                      fill="#8DD49E" 
                      stroke="#3D2B28" 
                      strokeWidth="3.5" 
                      strokeLinejoin="round" 
                    />
                    <path d="M 50 46 L 50 20" stroke="#5EA871" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                  </g>

                  {/* Leaf 2: Right */}
                  <g transform="rotate(90 50 46)">
                    <path 
                      d="M 50 46 C 42 38 31 30 31 18 C 31 8 41 6 50 16 C 59 6 69 8 69 18 C 69 30 58 38 50 46 Z" 
                      fill="#7BC88F" 
                      stroke="#3D2B28" 
                      strokeWidth="3.5" 
                      strokeLinejoin="round" 
                    />
                    <path d="M 50 46 L 50 20" stroke="#4E9963" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                  </g>

                  {/* Leaf 3: Bottom */}
                  <g transform="rotate(180 50 46)">
                    <path 
                      d="M 50 46 C 42 38 31 30 31 18 C 31 8 41 6 50 16 C 59 6 69 8 69 18 C 69 30 58 38 50 46 Z" 
                      fill="#9FE2AF" 
                      stroke="#3D2B28" 
                      strokeWidth="3.5" 
                      strokeLinejoin="round" 
                    />
                    <path d="M 50 46 L 50 20" stroke="#5EA871" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                  </g>

                  {/* Leaf 4: Left */}
                  <g transform="rotate(270 50 46)">
                    <path 
                      d="M 50 46 C 42 38 31 30 31 18 C 31 8 41 6 50 16 C 59 6 69 8 69 18 C 69 30 58 38 50 46 Z" 
                      fill="#7EC991" 
                      stroke="#3D2B28" 
                      strokeWidth="3.5" 
                      strokeLinejoin="round" 
                    />
                    <path d="M 50 46 L 50 20" stroke="#4E9963" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                  </g>

                  {/* Cute center sparkle node */}
                  <circle cx="50" cy="46" r="4.5" fill="#F9D342" stroke="#3D2B28" strokeWidth="2" />
                  <circle cx="48.5" cy="44.5" r="1.2" fill="#FFFFFF" />
                </svg>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-serif-display text-2xl md:text-3xl font-black tracking-tight text-[#3D2B28] leading-none">
                    lucky<span className="text-[#FA7B93]">charm</span>
                  </span>
                  <span className="text-xs text-[#7BC88F] animate-bounce">☘</span>
                </div>
                <span className="text-[9px] md:text-[10px] font-bold tracking-widest text-[#FFB085] font-mono uppercase">
                  HANDMADE CERAMICS & WORKSHOPS
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    id={`nav-${item.page}`}
                    onClick={() => navigate(item.page)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all uppercase flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#FA7B93] text-white shadow-[2px_2px_0px_#3D2B28]'
                        : 'text-[#3D2B28] hover:bg-[#FFB085]/20 hover:text-[#FA7B93]'
                    }`}
                  >
                    {item.label}
                    {item.badge && (
                      <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                        item.badge === 'BOOKING' ? 'bg-[#F9D342] text-[#3D2B28] border border-[#3D2B28]' : 'bg-[#FFAAA6] text-white'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Standout BOOK A WORKSHOP CTA button */}
              <button
                id="nav-book-workshop-cta"
                onClick={() => navigate('workshops')}
                className="ml-2 hidden xl:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-[#3D2B28] bg-[#F9D342] text-[#3D2B28] font-black text-xs uppercase hover:bg-[#FFAAA6] hover:text-white transition-all shadow-[2px_2px_0px_#3D2B28]"
              >
                <span>Book Workshop</span>
                <span className="text-xs">✦</span>
              </button>
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search Trigger */}
              <button
                id="search-open-btn"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-full border-2 border-[#3D2B28] bg-[#FFFBF8] hover:bg-[#F9D342] text-[#3D2B28] transition-colors shadow-[2px_2px_0px_#3D2B28]"
                aria-label="Search ceramics"
              >
                <Search className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              {/* Wishlist Button */}
              <button
                id="wishlist-btn"
                onClick={() => navigate('wishlist')}
                className="relative p-2 rounded-full border-2 border-[#3D2B28] bg-[#FFFBF8] hover:bg-[#FFAAA6] hover:text-white text-[#3D2B28] transition-colors shadow-[2px_2px_0px_#3D2B28]"
                aria-label="Wishlist"
              >
                <Heart className="w-4 h-4 md:w-5 md:h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#FA7B93] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-[#3D2B28]">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                id="cart-drawer-btn"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border-2 border-[#3D2B28] bg-[#FA7B93] text-white font-bold text-xs md:text-sm hover:bg-[#F88D9E] hover:scale-105 transition-all shadow-[2px_2px_0px_#3D2B28]"
                aria-label="Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">BAG</span>
                <span className="bg-[#F9D342] text-[#3D2B28] px-1.5 py-0.5 rounded-full text-xs font-black border border-[#3D2B28]">
                  {totalCartItems}
                </span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-[#FFF7F6] p-6 flex flex-col justify-between overflow-y-auto border-8 border-[#3D2B28]"
          >
            {/* Header in Overlay */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#7BC88F] border-2 border-[#3D2B28] flex items-center justify-center text-white text-lg font-bold shadow-[1px_1px_0px_#3D2B28]">
                  🍀
                </div>
                <span className="font-serif-display text-2xl font-black text-[#3D2B28]">
                  lucky<span className="text-[#FA7B93]">charm</span>
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-[#FFFBF8] border-2 border-[#3D2B28] text-[#3D2B28] hover:bg-[#FFAAA6] hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="my-8 flex flex-col gap-3">
              {navLinks.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    navigate(item.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left font-serif-display text-3xl font-black tracking-tight py-2 border-b-2 border-[#3D2B28]/15 flex items-center justify-between ${
                    currentPage === item.page ? 'text-[#FA7B93] underline' : 'text-[#3D2B28]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-xs bg-[#F9D342] text-[#3D2B28] border border-[#3D2B28] px-2.5 py-1 rounded-full font-mono font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
              
              <button
                onClick={() => {
                  navigate('gift-cards');
                  setMobileMenuOpen(false);
                }}
                className="text-left font-serif-display text-3xl font-black tracking-tight py-2 border-b-2 border-[#3D2B28]/15 text-[#3D2B28]"
              >
                Gift Cards
              </button>

              <button
                onClick={() => {
                  navigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="text-left font-serif-display text-3xl font-black tracking-tight py-2 border-b-2 border-[#3D2B28]/15 text-[#3D2B28]"
              >
                Contact & Studio
              </button>
            </div>

            {/* Bottom Actions in Mobile Menu */}
            <div className="bg-[#FFFBF8] p-4 rounded-2xl border-2 border-[#3D2B28] flex items-center justify-between">
              <span className="font-hand text-xl font-bold text-[#3D2B28]">
                "Sparkle & speckle every day."
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setCurrency(currency === 'INR' ? 'USD' : 'INR');
                  }}
                  className="px-3 py-1.5 rounded-full border-2 border-[#3D2B28] bg-[#FBE174] font-bold text-xs"
                >
                  {currency === 'INR' ? '₹ INR' : '$ USD'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
