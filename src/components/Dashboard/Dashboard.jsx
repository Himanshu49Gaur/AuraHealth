import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Flame, Droplets, Moon, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const weekData = [
  { day: 'Mon', calories: 2100, goal: 2400 },
  { day: 'Tue', calories: 2500, goal: 2400 },
  { day: 'Wed', calories: 2350, goal: 2400 },
  { day: 'Thu', calories: 1900, goal: 2400 },
  { day: 'Fri', calories: 2800, goal: 2400 },
  { day: 'Sat', calories: 2400, goal: 2400 },
  { day: 'Sun', calories: 2200, goal: 2400 },
];

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      
      {/* Contextual Intelligence Insight Engine */}
      <div className="glass-panel insight-card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '0.85rem', borderRadius: '50%', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          <AlertCircle color="#ef4444" size={26} />
        </div>
        <div>
          <h3 style={{ color: '#ef4444', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Caffeine Crash Predicted <span style={{ fontSize: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.2)', padding: '2px 8px', borderRadius: '12px' }}>AI Insight</span>
          </h3>
          <p className="text-muted" style={{ lineHeight: '1.6' }}>
            Based on your log of "Large Iced Coffee" at 2:00 PM and your metabolic history, you may experience an energy dip soon. 
            Consider drinking 16oz of water and taking a short walk.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="glass-panel metric-card">
          <div className="metric-header">
            <h3>Calories</h3>
            <Flame className="text-gradient" />
          </div>
          <div className="metric-value">1,450 <span>/ 2,400 kcal</span></div>
          <div className="progress-bar"><div className="fill" style={{width: '60%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)'}}></div></div>
        </div>

        <div className="glass-panel metric-card">
          <div className="metric-header">
            <h3>Hydration Dynamic Goal</h3>
            <Droplets color="#3b82f6" />
          </div>
          <div className="metric-value">48 <span>/ 92 oz</span></div>
          <div className="progress-bar"><div className="fill" style={{width: '52%', background: '#3b82f6', boxShadow: '0 0 10px #3b82f6'}}></div></div>
          <p className="text-muted" style={{fontSize: '0.8rem', marginTop: '0.5rem'}}>Goal increased due to 85°F local weather</p>
        </div>

        <div className="glass-panel metric-card">
          <div className="metric-header">
            <h3>Sleep Quality</h3>
            <Moon color="#8b5cf6" />
          </div>
          <div className="metric-value text-gradient">7h 12m</div>
          <p className="text-muted" style={{fontSize: '0.85rem', marginTop: '0.5rem'}}>Optimal recovery detected, muscle growth maximized.</p>
        </div>
      </div>

      <div className="glass-panel chart-panel">
        <h3>Caloric Intake Trends</h3>
        <p className="text-muted" style={{marginBottom: '1.5rem'}}>Actual vs Goal over the last 7 days</p>
        <div style={{ height: 320, width: '100%' }}>
          <ResponsiveContainer minHeight={320}>
            <LineChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Line type="monotone" dataKey="calories" stroke="#10b981" strokeWidth={4} dot={{r: 5, fill: '#10b981', strokeWidth: 2}} activeDot={{r: 8}} />
              <Line type="monotone" dataKey="goal" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
