import React, { useState, useEffect } from 'react';
import { optimizeSchedule } from './utils/scheduler';
import Layout from './components/Layout';
import DocketBacklog from './components/DocketBacklog';
import OptimizedSchedule from './components/OptimizedSchedule';
import AddCaseModal from './components/AddCaseModal';
import './index.css';

const API_URL = 'http://127.0.0.1:5000/api/cases';

export default function App() {
  const [cases, setCases] = useState([]);
  // UPDATED: Added delegatedCases to ensure the v3 scheduler doesn't crash on empty states
  const [schedule, setSchedule] = useState({ prioritizedCases: [], delegatedCases: [], totalValue: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. READ: Fetch data from Local JSON Database when the app loads
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setCases(data))
      .catch(err => console.error("Failed to fetch docket from database:", err));
  }, []);

  // 2. AUTO-OPTIMIZE: Run algorithm silently when cases change
  useEffect(() => {
    if (cases.length > 0) {
      setSchedule(optimizeSchedule(cases, 8));
    } else {
      setSchedule({ prioritizedCases: [], delegatedCases: [], totalValue: 0 });
    }
  }, [cases]);

  // 3. CREATE: Send to Backend, then update UI
  const handleAddCase = async (newCase) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCase)
      });

      // ADDED: Visual error alerts so you never get a "silent failure" again
      if (!response.ok) {
        const errorData = await response.json();
        alert(`❌ Database Rejected Case:\n${errorData.message}`);
        throw new Error(errorData.message);
      }

      const savedCase = await response.json();
      setCases([...cases, savedCase]); // Instantly update UI
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        alert("❌ Cannot connect to server. Is your backend (node server.js) running?");
      }
      console.error("Database save failed:", err);
    }
  };

  // 4. DELETE: Remove from Backend, then update UI
  const handleDeleteCase = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Network response was not ok');

      // Filter it out of the UI
      setCases(cases.filter(c => c._id !== id));
    } catch (err) {
      alert("❌ Failed to resolve case in database.");
      console.error("Database delete failed:", err);
    }
  };

  return (
    <Layout>
      <div className="app-container">

        {/* Action Bar */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', marginBottom: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={() => setIsModalOpen(true)}
            style={{
              background: 'var(--item-bg)', border: '1px solid var(--item-border)',
              color: 'var(--text-main)', padding: '0.75rem 1.5rem', borderRadius: '8px',
              cursor: 'pointer', fontWeight: 'bold', letterSpacing: '0.05em',
              transition: 'all 0.2s ease', boxShadow: 'var(--card-shadow)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--item-hover-bg)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--item-bg)'}
          >
            + NEW CASE ENTRY
          </button>
        </div>

        <div className="grid-container">
          <DocketBacklog
            cases={cases}
            onOptimize={() => setSchedule(optimizeSchedule(cases, 8))}
            onDelete={handleDeleteCase}
          />
          <OptimizedSchedule schedule={schedule} />
        </div>
      </div>

      <AddCaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddCase={handleAddCase}
      />
    </Layout>
  );
}