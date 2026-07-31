import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import React, { Suspense, lazy } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import { useAuth } from './context/AuthContext';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Lazy loaded components for code splitting
const Home = lazy(() => import('./pages/Home'));
const CategoryPage = lazy(() => import('./components/CategoryPage'));
const GoldRatePage = lazy(() => import('./pages/GoldRatePage'));
const ProductDetails = lazy(() => import('./components/ProductDetails'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const PreciousMetalGuide = lazy(() => import('./pages/PreciousMetalGuide'));
const DiamondGuide = lazy(() => import('./pages/DiamondGuide'));
const JewelleryGuide = lazy(() => import('./pages/JewelleryGuide'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;

  return children;
};

// Home component moved to src/pages/Home.jsx

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <Router>
          <ScrollToTop />
          {/* Always Visible */}
          <Header />

          <Suspense fallback={<div className="global-suspense-loader"><div className="spinner"></div></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:categoryName" element={<CategoryPage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/gold-rate" element={<GoldRatePage />} />
              <Route path="/precious-metal-guide" element={<PreciousMetalGuide />} />
              <Route path="/diamond-guide" element={<DiamondGuide />} />
              <Route path="/jewellery-guide" element={<JewelleryGuide />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Protected user routes */}
              <Route path="/wishlist" element={
                <ProtectedRoute><WishlistPage /></ProtectedRoute>
              } />
              <Route path="/account" element={
                <ProtectedRoute><AccountPage /></ProtectedRoute>
              } />
              <Route path="/checkout" element={
                <ProtectedRoute><CheckoutPage /></ProtectedRoute>
              } />

              {/* Admin route */}
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </Suspense>

          {/* Always Visible */}
          <Footer />

        </Router>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
