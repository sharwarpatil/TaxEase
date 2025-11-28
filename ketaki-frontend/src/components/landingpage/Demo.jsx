import React from 'react';

const Demo = () => {
  return (
    <section style={{ padding: '80px 20px', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ 
          fontSize: '48px', 
          fontWeight: '700', 
          color: '#2E3D5C', 
          marginBottom: '20px' 
        }}>
          India's First Agentic AI Tax Filing
        </h2>
        <p style={{ 
          fontSize: '20px', 
          color: '#7B8794', 
          marginBottom: '60px' 
        }}>
          Just chat, file, and get your maximum refund – guaranteed.
        </p>
        
        <div style={{
          width: '100%',
          height: '500px',
          backgroundColor: '#E5E7EB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* Add your video here later */}
          <p style={{ color: '#9CA3AF', fontSize: '18px' }}>Video placeholder</p>
        </div>
      </div>
    </section>
  );
};

export default Demo;