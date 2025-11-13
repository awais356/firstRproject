import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Volunteers from './pages/Volunteers';
import Staff from './pages/Staff';
import Referrals from './pages/Referrals';
import Import from './pages/Import';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/referrals" element={<Referrals />} />
          <Route path="/import" element={<Import />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

