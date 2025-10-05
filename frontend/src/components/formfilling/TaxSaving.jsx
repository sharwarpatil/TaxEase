import React from 'react';

const TaxSaving = () => {
  return (
    <>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        minHeight: '400px',
        minWidth: '747px',
        padding: '60px',
        textAlign: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB',
        marginBottom: '20px'
      }}>
        <h3 style={{ fontSize: '18px', color: '#314259', marginBottom: '10px' }}>
          Tax Saving
        </h3>
        <p style={{ fontSize: '14px', color: '#64748B' }}>
          Coming soon...
        </p>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{
          padding: '12px 32px',
          backgroundColor: '#4A90E2',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '15px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#3B82F6';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#4A90E2';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
        >
          Go to next
        </button>
      </div>
    </>
  );
};

export default TaxSaving;