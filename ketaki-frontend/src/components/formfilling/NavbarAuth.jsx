import React, { useState, useEffect } from 'react';
import { ChevronDown, User, HelpCircle, LogOut, FileText, Menu, X } from 'lucide-react';

const NavbarAuth = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItemStyle = {
    padding: '12px 16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    transition: 'background-color 0.2s ease'
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      backgroundColor: '#e9eafc',
      padding: '20px 0',
      zIndex: 1000,
      fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <div style={{ fontSize: '28px', fontWeight: '600', color: '#314259' }}>TaxEase</div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>

          {isMobile ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {showMobileMenu ? <X size={24} color="#314259" /> : <Menu size={24} color="#314259" />}
              </button>
              
              {showMobileMenu && (
                <div style={{
                  position: 'absolute',
                  top: '45px',
                  right: 0,
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  padding: '8px 0',
                  minWidth: '200px',
                  zIndex: 1000
                }}>
                  <div 
                    style={menuItemStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <User size={16} /> My Profile
                  </div>
                  <div 
                    style={menuItemStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <HelpCircle size={16} /> Need Help?
                  </div>
                  <div 
                    style={menuItemStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <FileText size={16} /> My Tax Returns
                  </div>
                  <div style={{ borderTop: '1px solid #e5e7eb', margin: '4px 0' }} />
                  <div 
                    style={{...menuItemStyle, color: '#dc2626'}}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEE2E2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <LogOut size={16} /> Logout
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '4px'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#A5B4FC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <User size={20} color="#4C1D95" />
                  </div>
                  <ChevronDown size={18} color="#314259" />
                </button>
                
                {showProfileMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '50px',
                    right: 0,
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    padding: '8px 0',
                    minWidth: '200px',
                    zIndex: 1000
                  }}>
                    <div 
                      style={menuItemStyle}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <User size={16} /> My Profile
                    </div>
                    <div 
                      style={menuItemStyle}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <FileText size={16} /> My Tax Returns
                    </div>
                    <div style={{ borderTop: '1px solid #e5e7eb', margin: '4px 0' }} />
                    <div 
                      style={{...menuItemStyle, color: '#dc2626'}}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEE2E2'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <LogOut size={16} /> Logout
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavbarAuth;