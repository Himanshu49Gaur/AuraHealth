import React, { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import SmartLogger from './components/SmartLogger/SmartLogger';
import { Activity } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="text-gradient">Welcome back, Alex</h1>
            <p className="text-muted">You're doing great! Here is your personalized daily summary.</p>
          </div>
          <div className="glass-panel" style={{ padding: '0.5rem 1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center', borderRadius: '100px' }}>
            <Activity className="text-gradient" size={20} />
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Resting Heart Rate: 68 bpm</span>
          </div>
        </header>
        
        {/* Render Dashboard with Metrics and Insights */}
        <Dashboard />
        
        <div style={{ marginTop: '1rem' }}>
          <h2 className="text-gradient" style={{ marginBottom: '1rem' }}>Log a Meal</h2>
          <SmartLogger />
        </div>

      </main>
    </div>
  );
}

export default App;
