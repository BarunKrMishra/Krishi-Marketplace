import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { authService } from './services/authService';
import { theme } from './theme';
import { Box, CircularProgress } from '@mui/material';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import BuyerDashboard from './pages/buyer/BuyerDashboard';
import CreateListingPage from './pages/farmer/CreateListingPage';
import EditListingPage from './pages/farmer/EditListingPage';
import ListingDetailPage from './pages/buyer/ListingDetailPage';
import ChatPage from './pages/shared/ChatPage';
import ConversationsListPage from './pages/shared/ConversationsListPage';
import ProfilePage from './pages/shared/ProfilePage';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagementPage from './pages/admin/UserManagementPage';
import SavedListingsPage from './pages/buyer/SavedListingsPage';
import FeedbackPage from './pages/shared/FeedbackPage';
import AnalyticsDashboard from './pages/shared/AnalyticsDashboard';
import PaymentPage from './pages/shared/PaymentPage';
import RatingsPage from './pages/shared/RatingsPage';
import PriceInsightsPage from './pages/shared/PriceInsightsPage';
import TransactionsPage from './pages/shared/TransactionsPage';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const [isValidating, setIsValidating] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const validateAuth = async () => {
      if (authService.isAuthenticated()) {
        const isValid = await authService.validateToken();
        setIsAuthenticated(isValid);
      } else {
        setIsAuthenticated(false);
      }
      setIsValidating(false);
    };
    validateAuth();
  }, []);

  if (isValidating) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const user = authService.getCurrentUser();
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const [isInitializing, setIsInitializing] = useState(true);

  // Initialize auth on app load
  useEffect(() => {
    const initializeAuth = async () => {
      // Check if user is authenticated and validate token
      if (authService.isAuthenticated()) {
        await authService.validateToken();
      }
      setIsInitializing(false);
    };
    initializeAuth();
  }, []);

  if (isInitializing) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/select-role" element={<RoleSelectionPage />} />
            
            <Route
              path="/farmer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <FarmerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/create-listing"
              element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <CreateListingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/edit-listing/:listing_id"
              element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <EditListingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/chat/:user_id"
              element={
                <ProtectedRoute allowedRoles={['buyer', 'farmer']}>
                  <ChatPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/conversations"
              element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <ConversationsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmer/profile"
              element={
                <ProtectedRoute allowedRoles={['farmer']}>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/buyer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <BuyerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/listing/:listing_id"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <ListingDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/chat/:user_id"
              element={
                <ProtectedRoute allowedRoles={['buyer', 'farmer']}>
                  <ChatPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/conversations"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <ConversationsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/saved-listings"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <SavedListingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buyer/profile"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AnalyticsDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <UserManagementPage />
                </ProtectedRoute>
              }
            />
            
            {/* Feedback */}
            <Route
              path="/feedback"
              element={<FeedbackPage />}
            />
            
            {/* Payments */}
            <Route
              path="/payment/:listing_id"
              element={
                <ProtectedRoute allowedRoles={['buyer']}>
                  <PaymentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/transactions"
              element={
                <ProtectedRoute allowedRoles={['farmer', 'buyer']}>
                  <TransactionsPage />
                </ProtectedRoute>
              }
            />
            
            {/* Ratings */}
            <Route
              path="/ratings/:user_id"
              element={<RatingsPage />}
            />
            
            {/* Insights */}
            <Route
              path="/insights"
              element={
                <ProtectedRoute allowedRoles={['farmer', 'buyer']}>
                  <PriceInsightsPage />
                </ProtectedRoute>
              }
            />
            
            {/* Public listing detail */}
            <Route
              path="/listing/:listing_id"
              element={<ListingDetailPage />}
            />
          </Routes>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;

