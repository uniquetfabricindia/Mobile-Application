import React, { useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { getTheme } from './theme/theme';
import Layout from './components/layout/Layout';
import Dashboard from './pages/dashboard/Dashboard';
import ProductList from './pages/products/ProductList';
import ProductForm from './pages/products/ProductForm';
import CMSContent from './pages/cms/CMSContent';
import OrderList from './pages/orders/OrderList';
import SEOSettings from './pages/seo/SEOSettings';
import NotificationCenter from './pages/notifications/NotificationCenter';
import UserManagement from './pages/users/UserManagement';
import CategoryManagement from './pages/categories/CategoryManagement';
import CollectionManagement from './pages/collections/CollectionManagement';
import Login from './pages/auth/Login';
import CouponManagement from './pages/coupons/CouponManagement';
import ActivityLogs from './pages/activity-logs/ActivityLogs';
import ForgotPassword from './pages/auth/ForgotPassword';
import AdminManagement from './pages/system/AdminManagement';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { AppProvider } from './context/AppContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function AppContent() {
  // Fixed to light mode only
  const theme = useMemo(() => getTheme('light'), []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/edit/:id" element={<ProductForm />} />
            <Route path="categories" element={<CategoryManagement />} />
            <Route path="collections" element={<CollectionManagement />} />
            <Route path="orders" element={<OrderList />} />
            <Route path="cms" element={<CMSContent />} />
            <Route path="coupons" element={<CouponManagement />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="notifications" element={<NotificationCenter />} />
            <Route path="seo" element={<SEOSettings />} />
            <Route path="activity-logs" element={<ActivityLogs />} />
            <Route path="system/admins" element={<AdminManagement />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
