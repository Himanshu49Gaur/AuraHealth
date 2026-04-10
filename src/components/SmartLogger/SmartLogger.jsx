import React, { useState } from 'react';
import { Mic, Send, Image as ImageIcon, ScanBarcode, Sparkles } from 'lucide-react';

export default function SmartLogger() {
  const [input, setInput] = useState('');
  const [parsing, setParsing] = useState(false);

  const handleLog = (e) => {
    e.preventDefault();
    if (!input) return;
    setParsing(true);
    setTimeout(() => {
      setParsing(false);
      setInput('');
    }, 1500);
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '2px solid var(--accent)' }}>
      <p className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Sparkles size={16} className="text-gradient" />
        AI-Powered Natural Language Processing
      </p>
      
      <form onSubmit={handleLog} style={{ position: 'relative' }}>
        <textarea 
          className="input-glass"
          rows="3"
          placeholder='Type anything... e.g., "I just had a bowl of oatmeal with blueberries"'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ resize: 'none', paddingRight: '140px', paddingBottom: '3rem' }}
        />
        
        <div style={{ position: 'absolute', bottom: '15px', right: '15px', display: 'flex', gap: '0.75rem', alignItems: 'center', zIndex: 10 }}>
          <button type="button" className="btn-icon" title="Voice Log">
            <Mic size={18} />
          </button>
          <button type="button" className="btn-icon" title="Photo Log">
            <ImageIcon size={18} />
          </button>
          <button type="button" className="btn-icon" title="Scan Barcode">
            <ScanBarcode size={18} />
          </button>
          <button type="submit" className="btn-primary" disabled={parsing} style={{ padding: '0.6rem 1.25rem', borderRadius: '100px' }}>
            {parsing ? 'Parsing AI...' : <><Send size={16} /> Log Meal</>}
          </button>
        </div>
      </form>
      
      <style>{`
        .btn-icon {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-main);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.2s;
        }
        .btn-icon:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          color: var(--accent);
          border-color: var(--accent);
        }
      `}</style>
    </div>
  );
}
