import { Routes, Route } from 'react-router';
import { useEffect } from 'react';
import { StoreProvider, useStore } from '@/contexts/StoreContext';
import Navbar from '@/sections/Navbar';
import Home from '@/pages/Home';
import Products from '@/pages/Products';
import ProductDetail from '@/pages/ProductDetail';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Admin from '@/pages/Admin';

function ThemeController() {
  const { siteConfig } = useStore();
  useEffect(() => {
    document.body.setAttribute('data-theme', siteConfig.theme || 'default');
  }, [siteConfig.theme]);
  return null;
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ThemeController />
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route path="/" element={<AppLayout><Home /></AppLayout>} />
        <Route path="/products" element={<AppLayout><Products /></AppLayout>} />
        <Route path="/products/:id" element={<AppLayout><ProductDetail /></AppLayout>} />
        <Route path="/cart" element={<AppLayout><Cart /></AppLayout>} />
        <Route path="/checkout" element={<AppLayout><Checkout /></AppLayout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </StoreProvider>
  );
}
