// ==========================================
// FILE: src/components/layout/FormHeader.jsx
// ==========================================
import React from 'react';
import { ArrowLeft } from 'lucide-react';

const FormHeader = ({ 
  title, 
  subtitle, 
  description,
  onBack,
  icon: Icon 
}) => {
  return (
    <div style={{ marginBottom: '40px' }}>
      {/* Back button + Title - TITLE CENTERED */}
      <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px', justifyContent: 'center', position: 'relative' }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: '8px',
            borderRadius: '50%',
            transition: 'background-color 0.2s ease',
            position: 'absolute',
            left: 0
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <ArrowLeft size={24} color="#314259" />
        </button>
        <span style={{ fontSize: '24px', fontWeight: '600', color: '#314259', fontFamily: 'Inter, sans-serif' }}>
          {title}
        </span>
      </div>

      {/* Icon + Subtitle + Description - LEFT ALIGNED, SIDE BY SIDE */}
      {(subtitle || Icon) && (
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', alignItems: 'center' }}>
          {Icon && (
            <div style={{
              width: '48px',
              height: '48px',
              backgroundColor: '#FCE7F3',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Icon color="#EC4899" size={24} />
            </div>
          )}
          {subtitle && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '5px', color: '#6c7581ff', fontFamily: 'Inter, sans-serif', margin: 0 }}>
                {subtitle}
              </h3>
              {description && (
                <p style={{ fontSize: '14px', color: '#64748B', margin: 0, fontFamily: 'Inter, sans-serif' }}>
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FormHeader;