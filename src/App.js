import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './domains/auth/LoginPage';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './domains/bi/Dashboard';
import LiveFleetMap from './domains/transit/LiveFleetMap';
import FinesList from './domains/fines/FinesList';
import WalletList from './domains/wallet/WalletList';
import UserList from './domains/users/UserList';
import StationList from './domains/stations/StationList';
import SettingsPage from './domains/settings/SettingsPage';
import ProfilePage from './domains/auth/ProfilePage';
import NotificationsPage from './domains/notifications/NotificationsPage';
import FraudCenter from './domains/fraud/FraudCenter';
import ProtectedRoute from './core/auth/ProtectedRoute';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />}>
          <Route path="/dashboard" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="map" element={<LiveFleetMap />} />
            <Route path="fines" element={<FinesList />} />
            <Route path="wallets" element={<WalletList />} />
            <Route path="users" element={<UserList />} />
            <Route path="stations" element={<StationList />} />
            <Route path="fraud" element={<FraudCenter />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>

      </Routes>
    </Router>
  );
}

export default App;