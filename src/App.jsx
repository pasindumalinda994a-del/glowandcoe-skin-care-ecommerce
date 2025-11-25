
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ContactPage from './pages/ContactPage';
import ProductPage from './pages/ProductPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import CheckoutPage from './pages/CheckoutPage';
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';
import CheckoutCancelPage from './pages/CheckoutCancelPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
// Collection pages
import PuritePage from './pages/PuritePage';
import HydraPage from './pages/HydraPage';
import NutriPage from './pages/NutriPage';
import EverYouthPage from './pages/EverYouthPage';
import AllProductsPage from './pages/AllProductsPage';

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/all-products" element={<AllProductsPage />} />
        <Route path="/collection/purite" element={<PuritePage />} />
        <Route path="/collection/hydra" element={<HydraPage />} />
        <Route path="/collection/nutri" element={<NutriPage />} />
        <Route path="/collection/ever-youth" element={<EverYouthPage />} />
        <Route path="/collection/anti-age" element={<EverYouthPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
        <Route path="/checkout/cancel" element={<CheckoutCancelPage />} />
      </Routes>
      <CartDrawer />
    </CartProvider>
  );
}

export default App;
