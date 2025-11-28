// ==========================================
// FILE: src/components/layout/PageWrapper.jsx
// ==========================================
import React from 'react';

const PageWrapper = ({ children, backgroundColor = '#FFFFFF' }) => {
  return (
    <div style={{ backgroundColor, minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ flex: 1 }}>
        {children}
      </div>
    </div>
  );
};

export default PageWrapper;