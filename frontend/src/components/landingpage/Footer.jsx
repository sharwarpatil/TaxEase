import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#1E293B', padding: '40px 20px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '30px', borderBottom: '1px solid #334155' }}>
          <div>
            <h4 style={{ fontSize: '28px', fontWeight: '700', color: 'white', marginBottom: '8px' }}>TaxEase</h4>
            <p style={{ color: '#94A3B8', fontSize: '14px' }}>
              India's largest tax and financial services platform
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '60px' }}>
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'white', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Products</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ color: '#94A3B8', marginBottom: '8px', fontSize: '14px', cursor: 'pointer' }}>Self ITR Filing</li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'white', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Resources</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ color: '#94A3B8', marginBottom: '8px', fontSize: '14px', cursor: 'pointer' }}>Help Center</li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'white', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Company</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ color: '#94A3B8', marginBottom: '8px', fontSize: '14px', cursor: 'pointer' }}>About Us</li>
                <li style={{ color: '#94A3B8', marginBottom: '8px', fontSize: '14px', cursor: 'pointer' }}>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div style={{ paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#64748B', fontSize: '14px' }}>© 2025 TaxEase. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#" style={{ color: '#64748B', fontSize: '14px', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#64748B', fontSize: '14px', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;