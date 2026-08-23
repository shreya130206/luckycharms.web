import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WorkshopBookingModal } from './components/WorkshopBookingModal';
import { SearchModal } from './components/SearchModal';
import { ProductModal } from './components/ProductModal';

// Pages
import { HomeView } from './pages/HomeView';
import { ShopView } from './pages/ShopView';
import { ProductDetailView } from './pages/ProductDetailView';
import { WorkshopsView } from './pages/WorkshopsView';
import { WorkshopDetailView } from './pages/WorkshopDetailView';
import { StudioView } from './pages/StudioView';
import { CommunityView } from './pages/CommunityView';
import { JournalView } from './pages/JournalView';
import { JournalArticleView } from './pages/JournalArticleView';
import { AboutView } from './pages/AboutView';
import { GiftCardsView } from './pages/GiftCardsView';
import { ContactView } from './pages/ContactView';
import { WishlistView } from './pages/WishlistView';
import { CustomizerView } from './pages/CustomizerView';

const MainContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView />;
      case 'shop':
        return <ShopView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'workshops':
        return <WorkshopsView />;
      case 'workshop-detail':
        return <WorkshopDetailView />;
      case 'customizer':
        return <CustomizerView />;
      case 'studio':
        return <StudioView />;
      case 'community':
        return <CommunityView />;
      case 'journal':
        return <JournalView />;
      case 'journal-article':
        return <JournalArticleView />;
      case 'about':
        return <AboutView />;
      case 'gift-cards':
        return <GiftCardsView />;
      case 'contact':
        return <ContactView />;
      case 'wishlist':
        return <WishlistView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#222222] selection:bg-[#F05A78] selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {renderView()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <CartDrawer />
      <CheckoutModal />
      <WorkshopBookingModal />
      <SearchModal />
      <ProductModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
