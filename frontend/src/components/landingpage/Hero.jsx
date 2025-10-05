import React from 'react';

const Hero = () => {
  return (
    <section style={{ backgroundColor: '#E9EAFC', padding: '60px 20px 0 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '60px', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{
            backgroundColor: 'white',
            display: 'inline-block',
            padding: '12px 20px',
            borderRadius: '25px',
            marginBottom: '30px',
            fontSize: '16px',
            fontWeight: '500'
          }}>
            <span style={{ color: 'green', fontWeight: '700' }}>₹1766.69 Cr</span> <span style={{ fontWeight: '400' }}>Refund processed this year</span>
          </div>
          <h1 style={{ fontSize: '48px', fontWeight: '700', color: '#314259', marginBottom: '40px', whiteSpace: 'nowrap' }}>
            Get Maximum Tax Refund
          </h1>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #fff3caff 0%, #FFFFFF 40%)',
              padding: '30px',
              borderRadius: '16px',
              flex: 1
            }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>✍️</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#2E3D5C', marginBottom: '5px' }}>Self ITR filing</h3>
              <p style={{ color: '#7B8794', marginBottom: '20px' }}>100% accuracy</p>
              <button style={{
                width: '100%',
                padding: '14px',
                backgroundColor: '#4A90E2',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>File Now</button>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #ffe4e4ff 0%, #FFFFFF 40%)',
              padding: '30px',
              borderRadius: '16px',
              flex: 1
            }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>👤</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#2E3D5C', marginBottom: '5px' }}>Talk to our AI Assistant</h3>
              <p style={{ color: '#7B8794', marginBottom: '20px' }}>Get instant answers and personalized tax advice</p>
              <button style={{
                width: '100%',
                padding: '14px',
                backgroundColor: '#4A90E2',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>Try Now</button>
            </div>
          </div>
        </div>
        
        <div style={{ position: 'relative', flex: 1, marginBottom: '-5px'}}>
          <img src="/images/girl.svg" 
               alt="Person" 
               style={{ width: '100%', height: '600px', borderRadius: '20px', transform: 'translateX(30px)'  }} />
          {/* <div style={{
            position: 'absolute',
            top: '-10px',
            left: '-30px',
            backgroundColor: 'white',
            padding: '15px',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            minWidth: '220px',
            maxWidth: '220px'
          }}>
            <div style={{ marginBottom: '15px' }}>
              <div style={{ fontSize: '14px', color: '#7B8794', marginBottom: '5px' }}>Total Refund</div>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#2E3D5C' }}>₹ 1,04,905</div>
            </div>
            <div style={{
              backgroundColor: '#E3F2FD',
              padding: '8px 12px',
              borderRadius: '8px',
              fontSize: '13px',
              marginBottom: '15px'
            }}>
              🤖 Auto selecting regime
            </div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>New regime</span>
                <span style={{ fontSize: '14px', color: '#4CAF50', fontWeight: '600' }}>Saves ₹ 40,000</span>
              </div>
              <div style={{ height: '6px', backgroundColor: '#E0E0E0', borderRadius: '3px' }}>
                <div style={{ width: '75%', height: '100%', backgroundColor: '#4CAF50', borderRadius: '3px' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>Old regime</span>
                <span style={{ fontSize: '14px', color: '#FF9800', fontWeight: '600' }}>Saves ₹ 2,330</span>
              </div>
              <div style={{ height: '6px', backgroundColor: '#E0E0E0', borderRadius: '3px' }}>
                <div style={{ width: '25%', height: '100%', backgroundColor: '#FF9800', borderRadius: '3px' }}></div>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;