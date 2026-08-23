import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Workshop, CartItem, BookingDetails, JournalArticle } from '../types';
import { PRODUCTS, WORKSHOPS, JOURNAL_ARTICLES } from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedWorkshopId: string | null;
  setSelectedWorkshopId: (id: string | null) => void;
  selectedArticleSlug: string | null;
  setSelectedArticleSlug: (slug: string | null) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isBookingModalOpen: boolean;
  setIsBookingModalOpen: (open: boolean) => void;
  bookingWorkshop: Workshop | null;
  setBookingWorkshop: (workshop: Workshop | null) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  currency: 'INR' | 'USD';
  setCurrency: (c: 'INR' | 'USD') => void;
  formatPrice: (inrAmount: number) => string;
  triggerConfetti: () => void;
  completedBookings: BookingDetails[];
  addBooking: (booking: BookingDetails) => void;
  discountCode: string;
  discountPercent: number;
  applyDiscountCode: (code: string) => boolean;
  navigate: (page: string, paramId?: string) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (prod: Product | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState<string | null>(null);
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    return [
      { product: PRODUCTS[0], quantity: 1 }
    ];
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Workshop booking modal state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingWorkshop, setBookingWorkshop] = useState<Workshop | null>(null);
  const [completedBookings, setCompletedBookings] = useState<BookingDetails[]>([]);

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(['prod-1', 'prod-3']);

  // Currency
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  // Discount code
  const [discountCode, setDiscountCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedProductId, selectedWorkshopId, selectedArticleSlug]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F05A78', '#F5C84C', '#78C9D9', '#7FBF72', '#E94468']
      });
    } catch {
      // Fallback
    }
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
    triggerConfetti();
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const formatPrice = (inrAmount: number) => {
    if (currency === 'USD') {
      const usd = (inrAmount / 83.5).toFixed(2);
      return `$${usd}`;
    }
    return `₹${inrAmount.toLocaleString('en-IN')}`;
  };

  const applyDiscountCode = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'CHAOS10' || clean === 'WEIRD10') {
      setDiscountCode(clean);
      setDiscountPercent(10);
      triggerConfetti();
      return true;
    }
    if (clean === 'STUDIO20' || clean === 'OOF20') {
      setDiscountCode(clean);
      setDiscountPercent(20);
      triggerConfetti();
      return true;
    }
    return false;
  };

  const addBooking = (booking: BookingDetails) => {
    setCompletedBookings(prev => [booking, ...prev]);
  };

  const navigate = (page: string, paramId?: string) => {
    if (page === 'product-detail' && paramId) {
      setSelectedProductId(paramId);
    } else if (page === 'workshop-detail' && paramId) {
      setSelectedWorkshopId(paramId);
    } else if (page === 'journal-article' && paramId) {
      setSelectedArticleSlug(paramId);
    }
    setCurrentPage(page);
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedProductId,
        setSelectedProductId,
        selectedWorkshopId,
        setSelectedWorkshopId,
        selectedArticleSlug,
        setSelectedArticleSlug,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isBookingModalOpen,
        setIsBookingModalOpen,
        bookingWorkshop,
        setBookingWorkshop,
        wishlist,
        toggleWishlist,
        currency,
        setCurrency,
        formatPrice,
        triggerConfetti,
        completedBookings,
        addBooking,
        discountCode,
        discountPercent,
        applyDiscountCode,
        navigate,
        quickViewProduct,
        setQuickViewProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
