import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DashboardPage from '../domains/bi/Dashboard';
import LiveFleetMap from '../domains/transit/LiveFleetMap';
import FinesList from '../domains/fines/FinesList';

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <nav style={{ width: '250px', backgroundColor: '#2f3640', color: 'white', padding: '20px' }}>
        <h2>SITP Admin</h2>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>
            <Link to="/dashboard" style={{ color: 'white' }}>
              Dashboard BI
            </Link>
          </li>

          <li>
            <Link to="/dashboard/map" style={{ color: 'white' }}>
              Live Fleet Map
            </Link>
          </li>

          <li>
            <Link to="/dashboard/fines" style={{ color: 'white' }}>
              Gestion Infractions
            </Link>
          </li>
        </ul>
      </nav>

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="map" element={<LiveFleetMap />} />
          <Route path="fines" element={<FinesList />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;