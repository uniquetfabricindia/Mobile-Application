import React, { useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { getTheme } from './theme/theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PermissionProvider } from './context/PermissionContext';
import Login from './pages/auth/Login';
import Layout from './components/layout/Layout';
import OperationalDashboard from './pages/dashboard/OperationalDashboard';
import OrderManagement from './pages/orders/OrderManagement';
import InventoryManagement from './pages/inventory/InventoryManagement';
import TaskManagement from './pages/tasks/TaskManagement';
import ActivityLog from './pages/activity/ActivityLog';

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
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<OperationalDashboard />} />

            <Route path="orders" element={<OrderManagement />} />




            <Route path="inventory" element={<InventoryManagement />} />

            <Route path="tasks" element={<TaskManagement />} />
            <Route path="activity" element={<ActivityLog />} />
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
      <PermissionProvider>
        <AppContent />
      </PermissionProvider>
    </AuthProvider>
  );
}

export default App;
