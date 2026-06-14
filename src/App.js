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
import VehicleList from './domains/vehicles/VehicleList';
import TripList from './domains/trips/TripList';
import ScheduleList from './domains/schedules/ScheduleList';
import ConnectionList from './domains/connections/ConnectionList';
import SubscriptionList from './domains/subscriptions/SubscriptionList';
import FareList from './domains/fares/FareList';
import InvoiceList from './domains/invoices/InvoiceList';
import IncidentList from './domains/incidents/IncidentList';
import ProtectedRoute from './core/auth/ProtectedRoute';

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />}>
          <Route path="/dashboard" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="map" element={<LiveFleetMap />} />
            <Route path="trips" element={<TripList />} />
            <Route path="vehicles" element={<VehicleList />} />
            <Route path="stations" element={<StationList />} />
            <Route path="schedules" element={<ScheduleList />} />
            <Route path="connections" element={<ConnectionList />} />
            <Route path="subscriptions" element={<SubscriptionList />} />
            <Route path="fares" element={<FareList />} />
            <Route path="fines" element={<FinesList />} />
            <Route path="wallets" element={<WalletList />} />
            <Route path="users" element={<UserList />} />
            <Route path="incidents" element={<IncidentList />} />
            <Route path="fraud" element={<FraudCenter />} />
            <Route path="invoices" element={<InvoiceList />} />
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
