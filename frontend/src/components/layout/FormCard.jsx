// ==========================================
// FILE: src/components/layout/FormCard.jsx
// ==========================================
import React from 'react';

const FormCard = ({ children }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '30px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      border: '1px solid #E5E7EB'
    }}>
      {children}
    </div>
  );
};

export default FormCard;