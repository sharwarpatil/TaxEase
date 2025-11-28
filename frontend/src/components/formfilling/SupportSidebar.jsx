// ==========================================
// FILE: src/components/SupportSidebar.jsx
// ==========================================
import React from 'react';

const SupportSidebar = () => {
  return (
    <div style={{ 
      width: '350px', 
      minWidth: '300px',
      paddingTop: '70px'  
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
      }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'start', marginBottom: '15px' }}>
          <div style={{ fontSize: '24px' }}>💬</div>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '5px', color: '#314259', fontFamily: 'Inter, sans-serif' }}>
              Contact Support
            </h4>
            <p style={{ fontSize: '13px', color: '#64748B', margin: 0, fontFamily: 'Inter, sans-serif' }}>
              AI and Expert assistance
            </p>
          </div>
        </div>
        <button style={{
          width: '100%',
          padding: '10px',
          border: '2px solid #4A90E2',
          backgroundColor: 'white',
          color: '#4A90E2',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5px',
          fontFamily: 'Inter, sans-serif',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#4A90E2';
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'white';
          e.currentTarget.style.color = '#4A90E2';
        }}
        >
          Chat Now →
        </button>
      </div>
    </div>
  );
};

export default SupportSidebar;