// ==========================================
// FILE: src/components/PanLinkingForm.jsx
// ==========================================
import React, { useState } from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import SupportSidebar from './SupportSidebar';

const PanLinkingForm = ({ onSkip, onUploadForm16, onProceed }) => {
  const [panNumber, setPanNumber] = useState('');
  const [dob, setDob] = useState('');
  const [otpMethod, setOtpMethod] = useState('aadhaar');
  const [errors, setErrors] = useState({ pan: '', dob: '' });

  const validatePAN = (value) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (value.length === 0) {
      return '';
    }
    if (value.length !== 10) {
      return 'PAN must be exactly 10 characters';
    }
    if (!panRegex.test(value)) {
      return 'Invalid PAN format (e.g., ABCDE1234F)';
    }
    return '';
  };

  const validateDate = (value) => {
    if (value.length === 0) {
      return '';
    }
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = value.match(dateRegex);
    
    if (!match) {
      return 'Date must be in DD/MM/YYYY format';
    }
    
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);
    
    if (month < 1 || month > 12) {
      return 'Invalid month';
    }
    
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > daysInMonth) {
      return 'Invalid day for the given month';
    }
    
    const inputDate = new Date(year, month - 1, day);
    const today = new Date();
    
    if (inputDate > today) {
      return 'Date cannot be in the future';
    }
    
    return '';
  };

  const handlePANChange = (e) => {
    const value = e.target.value.toUpperCase();
    setPanNumber(value);
    setErrors({ ...errors, pan: validatePAN(value) });
  };

  const handleDOBChange = (e) => {
    const value = e.target.value;
    setDob(value);
    setErrors({ ...errors, dob: validateDate(value) });
  };

  const handleProceed = () => {
    const panError = validatePAN(panNumber);
    const dobError = validateDate(dob);
    
    if (panError || dobError) {
      setErrors({ pan: panError, dob: dobError });
      return;
    }
    
    onProceed();
  };

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '40px 20px', 
      minHeight: '60vh',
    //   backgroundColor: '#F8F9FF' 
    }}>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <div style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button 
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '8px',
                borderRadius: '50%',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <ArrowLeft size={24} color="#314259" />
            </button>
            <span style={{ fontSize: '24px', fontWeight: '600', color: '#314259', fontFamily: 'Inter, sans-serif' }}>
              Link your PAN to E - file
            </span>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
              border: '1px solid #E5E7EB'
          }}>
            <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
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
                <FileText color="#EC4899" size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '5px', color: '#314259', fontFamily: 'Inter, sans-serif' }}>
                  Provide your PAN details
                </h3>
                <p style={{ fontSize: '14px', color: '#64748B', margin: 0, fontFamily: 'Inter, sans-serif' }}>
                  To register you with IT Department
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#314259', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
                PAN Card Number
              </label>
              <input
                type="text"
                placeholder="Enter 10 digit PAN"
                value={panNumber}
                onChange={handlePANChange}
                maxLength={10}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: errors.pan ? '1px solid #EF4444' : '2px solid #D1D5DB',  
                  borderRadius: '8px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  fontFamily: 'Inter, sans-serif'
                }}
              />
              {errors.pan && (
                <p style={{ fontSize: '12px', color: '#EF4444', marginTop: '5px', fontFamily: 'Inter, sans-serif' }}>
                  {errors.pan}
                </p>
              )}
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#314259', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
                Date of birth
              </label>
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                value={dob}
                onChange={handleDOBChange}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: errors.dob ? '1px solid #EF4444' : '1px solid #E2E8F0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  fontFamily: 'Inter, sans-serif'
                }}
              />
              {errors.dob ? (
                <p style={{ fontSize: '12px', color: '#EF4444', marginTop: '5px', fontFamily: 'Inter, sans-serif' }}>
                  {errors.dob}
                </p>
              ) : (
                <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '5px', fontFamily: 'Inter, sans-serif' }}>
                  Specify date in a format like DD/MM/YYYY
                </p>
              )}
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '12px', color: '#314259', fontWeight: '600', fontFamily: 'Inter, sans-serif' }}>
                Choose a method to verify OTP
              </label>
              <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '15px', fontFamily: 'Inter, sans-serif' }}>
                OTP helps to verify your identity with the Income Tax Department.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="otp"
                    value="it"
                    checked={otpMethod === 'it'}
                    onChange={(e) => setOtpMethod(e.target.value)}
                    style={{ marginRight: '10px' }}
                  />
                  <span style={{ fontSize: '14px', color: '#314259', fontFamily: 'Inter, sans-serif' }}>IT Department registered mobile number</span>
                </label>
                
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="otp"
                    value="aadhaar"
                    checked={otpMethod === 'aadhaar'}
                    onChange={(e) => setOtpMethod(e.target.value)}
                    style={{ marginRight: '10px' }}
                  />
                  <span style={{ fontSize: '14px', color: '#314259', fontFamily: 'Inter, sans-serif' }}>Aadhaar registered mobile number</span>
                </label>
              </div>
            </div>

            <div style={{
              backgroundColor: '#EFF6FF',
              border: '2px solid #BFDBFE',
              borderRadius: '8px',
              padding: '12px',
              display: 'flex',
              gap: '10px',
              alignItems: 'start',
              marginBottom: '25px'
            }}>
              <span style={{ fontSize: '18px' }}>🛡️</span>
              <p style={{ fontSize: '13px', color: '#1E40AF', margin: 0, fontFamily: 'Inter, sans-serif' }}>
                TaxEase is a Government authorized ERI license holder. Your data is 100% secure with TaxEase.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
              <button
                onClick={onSkip}
                style={{
                  padding: '12px 24px',
                  border: '2px solid #4A90E2',
                  backgroundColor: 'white',
                  color: '#4A90E2',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: '600',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#4A90E2';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#4A90E2';
                }}
              >
                Skip for now
              </button>
              <button
                onClick={handleProceed}
                style={{
                  padding: '12px 32px',
                  border: 'none',
                  backgroundColor: '#4A90E2',
                  color: 'white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: '600',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#3B82F6';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#4A90E2';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Proceed
              </button>
            </div>

            <div style={{ marginTop: '30px', paddingTop: '25px', borderTop: '1px solid #E2E8F0' }}>
              <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '10px', fontFamily: 'Inter, sans-serif' }}>
                Forgot your PAN? No worries! Upload Form 16 and continue with your filing process
              </p>
              <button
                onClick={onUploadForm16}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#4A90E2',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  padding: 0,
                  fontFamily: 'Inter, sans-serif',
                  textDecoration: 'underline'
                }}
              >
                Upload Form 16
              </button>
            </div>
          </div>
        </div>

        <SupportSidebar />
      </div>
    </div>
  );
};

export default PanLinkingForm;