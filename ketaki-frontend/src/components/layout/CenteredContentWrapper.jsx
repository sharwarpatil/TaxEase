// ==========================================
// FILE: src/components/layout/CenteredContentWrapper.jsx
// ==========================================
import React from 'react';

const CenteredContentWrapper = ({ children, maxWidth = '600px' }) => {
  return (
    <div style={{ 
      maxWidth,
      margin: '0 auto',
      padding: '40px 20px',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {children}
    </div>
  );
};

export default CenteredContentWrapper;