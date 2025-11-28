import React from 'react';

const Products = () => {
  return (
    <section style={{ padding: '80px 20px', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '80px', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '48px', fontWeight: '700', color: '#2E3D5C', lineHeight: '1.3' }}>
            All our products are designed to deliver
          </h2>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop" 
                 alt="User" 
                 style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
            <div>
              <div style={{
                backgroundColor: '#37474F',
                color: 'white',
                padding: '15px 20px',
                borderRadius: '16px',
                marginBottom: '5px'
              }}>
                <div style={{ fontWeight: '500', marginBottom: '5px' }}>Divya, Interior designer</div>
                <div>Upload to filing in under 7 min</div>
              </div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop" 
                 alt="User" 
                 style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
            <div style={{
              backgroundColor: '#37474F',
              color: 'white',
              padding: '15px 20px',
              borderRadius: '16px'
            }}>
              I never thought this was possible 🔥
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start', justifyContent: 'flex-end' }}>
            <div style={{
              backgroundColor: '#F5F5F5',
              color: '#2E3D5C',
              padding: '15px 20px',
              borderRadius: '16px'
            }}>
              <div style={{ fontWeight: '500', marginBottom: '5px' }}>Jasdeep, Co-Founder</div>
              <div>My monthly GST savings of 5L is now helping business growth</div>
            </div>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop" 
                 alt="User" 
                 style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;