import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HRDashboard from './components/HRDashboard';
import PersonnelManagement from './components/PersonnelManagement';
import Layout from './components/Layout';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header style={{ background: '#2E86C1', color: 'white', padding: '10px 20px', textAlign: 'center' }}>
          <h1>🚀 Assos.Ai Manager</h1>
        </header>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HRDashboard />} />
            <Route path="personnel" element={<PersonnelManagement />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
