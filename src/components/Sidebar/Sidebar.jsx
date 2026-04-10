import React from 'react';
import { LayoutDashboard, PenLine, BarChart3, Settings, LogOut, Apple } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-brand">
        <Apple className="brand-icon" size={32} />
        <h2 className="text-gradient">AuraHealth</h2>
      </div>

      <nav className="sidebar-nav">
        <a href="#/" className="nav-item active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>
        <a href="#/" className="nav-item">
          <PenLine size={20} />
          <span>Smart Log</span>
        </a>
        <a href="#/" className="nav-item">
          <BarChart3 size={20} />
          <span>Insights</span>
        </a>
        <a href="#/" className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </a>
      </nav>

      <div className="sidebar-footer">
        <a href="#/" className="nav-item text-muted">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}
