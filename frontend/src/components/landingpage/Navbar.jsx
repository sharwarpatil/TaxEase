import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      backgroundColor: '#e9eafc',
      padding: '20px 0',
      zIndex: 1000,
      // boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <div style={{ fontSize: '28px', fontWeight: '600', color: '#314259' }}>TaxEase</div>
        <button 
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.backgroundColor = '#4A90E2';
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#4A90E2';
          }}
          style={{
            padding: '12px 24px',
            border: '2px solid #4A90E2',
            backgroundColor: 'transparent',
            color: '#4A90E2',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: '700',
            transition: 'all 0.3s ease'
          }}>
          Login/Sign-up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;