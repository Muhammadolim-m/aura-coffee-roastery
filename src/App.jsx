import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import TopTrendingSlider from './components/TopTrendingSlider';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CustomizerModal from './components/CustomizerModal';
import CheckoutModal from './components/CheckoutModal';
import SuccessModal from './components/SuccessModal';
import ToastContainer from './components/ToastContainer';

import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import BaristaPage from './pages/BaristaPage';
import AboutPage from './pages/AboutPage';
import EventsPage from './pages/EventsPage';
import ContactsPage from './pages/ContactsPage';
import AdminPage from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isAdmin = pathname === '/admin';

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0906] text-stone-200 antialiased selection:bg-amber-500 selection:text-stone-950">
      <ScrollToTop />
      {!isAdmin && <Navbar />}
      {!isAdmin && <TopTrendingSlider />}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/barista" element={<BaristaPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      {!isAdmin && <Footer />}
      <CartDrawer />
      <CustomizerModal />
      <CheckoutModal />
      <SuccessModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AppProvider>
  );
}
