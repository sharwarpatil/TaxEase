import React from 'react';

const Services = () => {
  const services = [
    { icon: '📄', title: 'AI Tax Chatbot', desc: 'Instant tax guidance and regime comparison.' },
    { icon: '📊', title: 'Your Tax Snapshot in Seconds', desc: "Visualize your total tax, savings, and deductions, clearly and instantly." },
    { icon: '☁️', title: 'Old vs New Regime Analysis', desc: 'Automatically compare both regimes and see which saves you more.' },
    { icon: '🧾', title: 'Data You Can Trust', desc: 'Your financial information is encrypted and never shared.' }
  ];
  
  return (
    <section style={{ padding: '80px 20px', backgroundColor: '#F5F7FA' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '48px', fontWeight: '700', color: '#2E3D5C', marginBottom: '15px' }}>
          India's tax and financial services platform
        </h2>
        <p style={{ fontSize: '18px', color: '#7B8794', marginBottom: '60px' }}>
          Explore our wide range of features
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
          {services.map((service, idx) => (
            <div key={idx} style={{
              backgroundColor: 'white',
              padding: '35px',
              borderRadius: '16px',
              textAlign: 'left',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>{service.icon}</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#2E3D5C', marginBottom: '10px' }}>
                {service.title}
              </h3>
              <p style={{ color: '#7B8794', marginBottom: '20px', fontSize: '15px' }}>{service.desc}</p>
              <a href="#" style={{ color: '#2196F3', textDecoration: 'none', fontWeight: '500' }}>
                Know more →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;