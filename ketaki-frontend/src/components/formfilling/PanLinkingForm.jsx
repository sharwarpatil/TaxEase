import React, { useState } from 'react';
import { FileText, Info } from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';
import CenteredContentWrapper from '../layout/CenteredContentWrapper';
import FormHeader from '../layout/FormHeader';
import FormCard from '../layout/FormCard';
import { verifyPAN, getTestPANs } from '../../services/panVerificationService';

const PanLinkingForm = ({ onSkip, onUploadForm16, onProceed, setFormData }) => {
  const [panNumber, setPanNumber] = useState('');
  const [dob, setDob] = useState('');
  const [otpMethod, setOtpMethod] = useState('aadhaar');
  const [errors, setErrors] = useState({ pan: '', dob: '' });
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timer, setTimer] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showTestPANs, setShowTestPANs] = useState(false);

  const validatePAN = (value) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (value.length === 0) return '';
    if (value.length !== 10) return 'PAN must be exactly 10 characters';
    if (!panRegex.test(value)) return 'Invalid PAN format (e.g., ABCDE1234F)';
    return '';
  };

  const validateDate = (value) => {
    if (value.length === 0) return '';
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = value.match(dateRegex);
    if (!match) return 'Date must be in DD/MM/YYYY format';
    
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);
    
    if (month < 1 || month > 12) return 'Invalid month';
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > daysInMonth) return 'Invalid day for the given month';
    
    const inputDate = new Date(year, month - 1, day);
    const today = new Date();
    if (inputDate > today) return 'Date cannot be in the future';
    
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

  const handleVerifyAndFetch = async () => {
    const panError = validatePAN(panNumber);
    const dobError = validateDate(dob);
    
    if (panError || dobError) {
      setErrors({ pan: panError, dob: dobError });
      return;
    }
    
    setIsVerifying(true);
    
    try {
      const result = await verifyPAN(panNumber, dob);
      
      console.log('✅ PAN Verification Successful:', result.data);
      
      // Auto-fill form data with ALL fields
      setFormData({
        firstName: result.data.firstName || '',
        middleName: result.data.middleName || '',
        lastName: result.data.lastName || '',
        dateOfBirth: result.data.dateOfBirth || '',
        fatherName: result.data.fatherName || '',
        aadhaar: result.data.aadhaar || '',
        pan: panNumber,  // Use the entered PAN
        mobile: result.data.mobile || '',
        email: result.data.email || '',
        flat: result.data.address?.flat || '',
        premise: result.data.address?.premise || '',
        road: result.data.address?.road || '',
        locality: result.data.address?.locality || '',
        pincode: result.data.address?.pincode || '',
        city: result.data.address?.city || '',
        state: result.data.address?.state || '',
        country: result.data.address?.country || 'INDIA'
      });
      
      alert('PAN verified successfully! Your details have been entered.');
      
      // Navigate to manual form after a short delay
      setTimeout(() => {
        onProceed();
      }, 500);
      
    } catch (error) {
      console.error('❌ PAN Verification Failed:', error);
      setErrors({ 
        pan: error.message || 'PAN verification failed', 
        dob: '' 
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSendOTP = () => {
    setOtpSent(true);
    setTimer(30);
    const countdown = setInterval(() => {
      setTimer(prev => {
        if (prev === 1) clearInterval(countdown);
        return prev - 1;
      });
    }, 1000);
  };

  const handleOTPChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOTP = [...otp];
    newOTP[index] = value;
    setOtp(newOTP);

    if (value && index < 5) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
    if (!value && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  const testPANs = getTestPANs();

  return (
    <PageWrapper>
      <CenteredContentWrapper maxWidth="700px">
        <FormHeader 
          title="Let's do the paperwork"
          subtitle="Verify your PAN to begin filing securely"
          onBack={() => {}}
          icon={FileText}
        />

        <FormCard>
          {/* Info box for test PANs */}
          <div style={{
            backgroundColor: '#FEF3C7',
            border: '2px solid #FCD34D',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
              <Info size={20} color="#92400E" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '13px', color: '#92400E', margin: '0 0 8px 0', fontWeight: '600' }}>
                  Demo Mode - Test PAN Numbers Available
                </p>
                <button
                  onClick={() => setShowTestPANs(!showTestPANs)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#92400E',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    padding: 0,
                    textDecoration: 'underline'
                  }}
                >
                  {showTestPANs ? 'Hide' : 'Show'} available test PANs
                </button>
                
                {showTestPANs && (
                  <div style={{ 
                    marginTop: '10px', 
                    padding: '10px', 
                    backgroundColor: '#FFFBEB',
                    borderRadius: '6px' 
                  }}>
                    <p style={{ fontSize: '11px', color: '#92400E', margin: '0 0 8px 0' }}>
                      <strong>Note:</strong> Enter DOB as shown in panDatabase.json (DD/MM/YYYY format)
                    </p>
                    {testPANs.map(pan => (
                      <div 
                        key={pan}
                        onClick={() => setPanNumber(pan)}
                        style={{
                          padding: '6px 10px',
                          fontSize: '13px',
                          color: '#92400E',
                          cursor: 'pointer',
                          borderRadius: '4px',
                          marginBottom: '4px',
                          backgroundColor: panNumber === pan ? '#FCD34D' : 'transparent'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FCD34D'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = panNumber === pan ? '#FCD34D' : 'transparent'}
                      >
                        {pan}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PAN Input */}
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

          {/* Date of Birth Input */}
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

          {/* Verify PAN Button */}
          <div style={{ marginBottom: '25px', textAlign: 'center' }}>
            <button
              onClick={handleVerifyAndFetch}
              disabled={isVerifying}
              style={{
                padding: '10px 18px',
                backgroundColor: isVerifying ? '#9CA3AF' : '#4A90E2',
                color: 'white',
                borderRadius: '6px',
                border: 'none',
                cursor: isVerifying ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                fontFamily: 'Inter, sans-serif',
                transition: '0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
              }}
              onMouseEnter={(e) => {
                if (!isVerifying) e.currentTarget.style.backgroundColor = '#3B82F6';
              }}
              onMouseLeave={(e) => {
                if (!isVerifying) e.currentTarget.style.backgroundColor = '#4A90E2';
              }}
            >
              {isVerifying ? 'Verifying...' : 'Verify PAN & Auto-fill Details'}
            </button>
          </div>

          {/* OTP Method Selection */}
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

          {/* OTP Section */}
          <div style={{ marginBottom: '25px', textAlign: 'center' }}>
            {!otpSent && (
              <button
                onClick={handleSendOTP}
                style={{
                  padding: '10px 18px',
                  backgroundColor: '#4A90E2',
                  color: 'white',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  fontFamily: 'Inter, sans-serif',
                  transition: '0.2s',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4A90E2'}
              >
                Get OTP
              </button>
            )}

            {otpSent && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <p style={{
                  fontSize: '14px',
                  color: '#314259',
                  marginBottom: '12px',
                  fontFamily: 'Inter, sans-serif',
                  textAlign: 'center',
                  maxWidth: '300px',
                  lineHeight: '20px'
                }}>
                  Enter the 6-digit OTP sent to your registered mobile number.
                </p>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '15px' }}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-input-${index}`}
                      value={digit}
                      maxLength={1}
                      onChange={(e) => handleOTPChange(e.target.value, index)}
                      style={{
                        width: '48px',
                        height: '50px',
                        textAlign: 'center',
                        fontSize: '20px',
                        border: '1px solid #CBD5E1',
                        borderRadius: '8px',
                        fontFamily: 'Inter, sans-serif'
                      }}
                    />
                  ))}
                </div>

                {timer > 0 ? (
                  <p style={{ fontSize: '14px', color: '#64748B', fontFamily: 'Inter, sans-serif', marginTop: '4px' }}>
                    Resend OTP in <strong>{timer}s</strong>
                  </p>
                ) : (
                  <button
                    onClick={handleSendOTP}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#4A90E2',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      padding: 0,
                      fontFamily: 'Inter, sans-serif',
                      textDecoration: 'underline'
                    }}
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            )}
          </div>
            
          {/* Security Info Box */}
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
            <p style={{ fontSize: '13px', color: '#1E40AF', margin: 0, fontFamily: 'Inter, sans-serif' }}>
              TaxEase is a Government authorized ERI license holder. Your data is 100% secure with TaxEase.
            </p>
          </div>

          {/* Action Buttons */}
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
              onClick={onProceed}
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
        </FormCard>
      </CenteredContentWrapper>
    </PageWrapper>
  );
};

export default PanLinkingForm;

//V1
// // ==========================================
// // FILE: src/components/formfilling/PanLinkingForm.jsx (NEW)
// // ==========================================
// import React, { useState } from 'react';
// import { FileText } from 'lucide-react';
// import PageWrapper from '../layout/PageWrapper';
// import CenteredContentWrapper from '../layout/CenteredContentWrapper';
// import FormHeader from '../layout/FormHeader';
// import FormCard from '../layout/FormCard';

// const PanLinkingForm = ({ onSkip, onUploadForm16, onProceed }) => {
//   const [panNumber, setPanNumber] = useState('');
//   const [dob, setDob] = useState('');
//   const [otpMethod, setOtpMethod] = useState('aadhaar');
//   const [errors, setErrors] = useState({ pan: '', dob: '' });
//   const [otpSent, setOtpSent] = useState(false);
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [timer, setTimer] = useState(0);


//   const validatePAN = (value) => {
//     const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
//     if (value.length === 0) {
//       return '';
//     }
//     if (value.length !== 10) {
//       return 'PAN must be exactly 10 characters';
//     }
//     if (!panRegex.test(value)) {
//       return 'Invalid PAN format (e.g., ABCDE1234F)';
//     }
//     return '';
//   };

//   const validateDate = (value) => {
//     if (value.length === 0) {
//       return '';
//     }
//     const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
//     const match = value.match(dateRegex);
    
//     if (!match) {
//       return 'Date must be in DD/MM/YYYY format';
//     }
    
//     const day = parseInt(match[1], 10);
//     const month = parseInt(match[2], 10);
//     const year = parseInt(match[3], 10);
    
//     if (month < 1 || month > 12) {
//       return 'Invalid month';
//     }
    
//     const daysInMonth = new Date(year, month, 0).getDate();
//     if (day < 1 || day > daysInMonth) {
//       return 'Invalid day for the given month';
//     }
    
//     const inputDate = new Date(year, month - 1, day);
//     const today = new Date();
    
//     if (inputDate > today) {
//       return 'Date cannot be in the future';
//     }
    
//     return '';
//   };

//   const handlePANChange = (e) => {
//     const value = e.target.value.toUpperCase();
//     setPanNumber(value);
//     setErrors({ ...errors, pan: validatePAN(value) });
//   };

//   const handleDOBChange = (e) => {
//     const value = e.target.value;
//     setDob(value);
//     setErrors({ ...errors, dob: validateDate(value) });
//   };

//   const handleProceed = () => {
//     const panError = validatePAN(panNumber);
//     const dobError = validateDate(dob);
    
//     if (panError || dobError) {
//       setErrors({ pan: panError, dob: dobError });
//       return;
//     }
    
//     onProceed();
//   };

//   const handleSendOTP = () => {
//   setOtpSent(true);
//   setTimer(30);
//   const countdown = setInterval(() => {
//     setTimer(prev => {
//       if (prev === 1) {
//         clearInterval(countdown);
//       }
//       return prev - 1;
//     });
//   }, 1000);
// };

// const handleOTPChange = (value, index) => {
//   if (!/^[0-9]?$/.test(value)) return; 

//   const newOTP = [...otp];
//   newOTP[index] = value;
//   setOtp(newOTP);

//   // Auto move forward
//   if (value && index < 5) {
//     document.getElementById(`otp-input-${index + 1}`).focus();
//   }

//   // Auto move backward
//   if (!value && index > 0) {
//     document.getElementById(`otp-input-${index - 1}`).focus();
//   }
// };

//   return (
//     <PageWrapper>
//       <CenteredContentWrapper maxWidth="700px">
//         <FormHeader 
//           title="Let’s do the paperwork"
//           subtitle="Verify your PAN to begin filing securely"
//           onBack={() => {}}
//           icon={FileText}
//         />

//         <FormCard>
//           {/* PAN Input */}
//           <div style={{ marginBottom: '20px' }}>
//             <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#314259', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
//               PAN Card Number
//             </label>
//             <input
//               type="text"
//               placeholder="Enter 10 digit PAN"
//               value={panNumber}
//               onChange={handlePANChange}
//               maxLength={10}
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: errors.pan ? '1px solid #EF4444' : '2px solid #D1D5DB',  
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 boxSizing: 'border-box',
//                 fontFamily: 'Inter, sans-serif'
//               }}
//             />
//             {errors.pan && (
//               <p style={{ fontSize: '12px', color: '#EF4444', marginTop: '5px', fontFamily: 'Inter, sans-serif' }}>
//                 {errors.pan}
//               </p>
//             )}
//           </div>

//           {/* Date of Birth Input */}
//           <div style={{ marginBottom: '25px' }}>
//             <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#314259', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
//               Date of birth
//             </label>
//             <input
//               type="text"
//               placeholder="DD/MM/YYYY"
//               value={dob}
//               onChange={handleDOBChange}
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: errors.dob ? '1px solid #EF4444' : '1px solid #E2E8F0',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 boxSizing: 'border-box',
//                 fontFamily: 'Inter, sans-serif'
//               }}
//             />
//             {errors.dob ? (
//               <p style={{ fontSize: '12px', color: '#EF4444', marginTop: '5px', fontFamily: 'Inter, sans-serif' }}>
//                 {errors.dob}
//               </p>
//             ) : (
//               <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '5px', fontFamily: 'Inter, sans-serif' }}>
//                 Specify date in a format like DD/MM/YYYY
//               </p>
//             )}
//           </div>

//           {/* OTP Method Selection */}
//           <div style={{ marginBottom: '25px' }}>
//             <label style={{ display: 'block', fontSize: '14px', marginBottom: '12px', color: '#314259', fontWeight: '600', fontFamily: 'Inter, sans-serif' }}>
//               Choose a method to verify OTP
//             </label>
//             <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '15px', fontFamily: 'Inter, sans-serif' }}>
//               OTP helps to verify your identity with the Income Tax Department.
//             </p>
            
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//               <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
//                 <input
//                   type="radio"
//                   name="otp"
//                   value="it"
//                   checked={otpMethod === 'it'}
//                   onChange={(e) => setOtpMethod(e.target.value)}
//                   style={{ marginRight: '10px' }}
//                 />
//                 <span style={{ fontSize: '14px', color: '#314259', fontFamily: 'Inter, sans-serif' }}>IT Department registered mobile number</span>
//               </label>
              
//               <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
//                 <input
//                   type="radio"
//                   name="otp"
//                   value="aadhaar"
//                   checked={otpMethod === 'aadhaar'}
//                   onChange={(e) => setOtpMethod(e.target.value)}
//                   style={{ marginRight: '10px' }}
//                 />
//                 <span style={{ fontSize: '14px', color: '#314259', fontFamily: 'Inter, sans-serif' }}>Aadhaar registered mobile number</span>
//               </label>
//             </div>
//           </div>

//           {/* OTP Section */}
//           <div style={{ marginBottom: '25px', textAlign: 'center' }}>

//             {/* Slim clean GET OTP button */}
//             {!otpSent && (
//               <button
//                 onClick={handleSendOTP}
//                 style={{
//                   padding: '10px 18px',
//                   backgroundColor: '#4A90E2',
//                   color: 'white',
//                   borderRadius: '6px',
//                   border: 'none',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                   fontWeight: '600',
//                   fontFamily: 'Inter, sans-serif',
//                   transition: '0.2s',
//                   boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
//                 }}
//                 onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
//                 onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4A90E2'}
//               >
//                 Get OTP
//               </button>
//             )}

//             {otpSent && (
//               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                
//                 <p style={{
//                   fontSize: '14px',
//                   color: '#314259',
//                   marginBottom: '12px',
//                   fontFamily: 'Inter, sans-serif',
//                   textAlign: 'center',
//                   maxWidth: '300px',
//                   lineHeight: '20px'
//                 }}>
//                   Enter the 6-digit OTP sent to your registered mobile number.
//                 </p>

//                 {/* 6-digit OTP input */}
//                 <div style={{ display: 'flex', gap: '12px', marginBottom: '15px' }}>
//                   {otp.map((digit, index) => (
//                     <input
//                       key={index}
//                       id={`otp-input-${index}`}
//                       value={digit}
//                       maxLength={1}
//                       onChange={(e) => handleOTPChange(e.target.value, index)}
//                       style={{
//                         width: '48px',
//                         height: '50px',
//                         textAlign: 'center',
//                         fontSize: '20px',
//                         border: '1px solid #CBD5E1',
//                         borderRadius: '8px',
//                         fontFamily: 'Inter, sans-serif'
//                       }}
//                     />
//                   ))}
//                 </div>

//                 {/* Timer + Resend */}
//                 {timer > 0 ? (
//                   <p style={{ fontSize: '14px', color: '#64748B', fontFamily: 'Inter, sans-serif', marginTop: '4px' }}>
//                     Resend OTP in <strong>{timer}s</strong>
//                   </p>
//                 ) : (
//                   <button
//                     onClick={handleSendOTP}
//                     style={{
//                       background: 'none',
//                       border: 'none',
//                       color: '#4A90E2',
//                       fontSize: '14px',
//                       fontWeight: '600',
//                       cursor: 'pointer',
//                       padding: 0,
//                       fontFamily: 'Inter, sans-serif',
//                       textDecoration: 'underline'
//                     }}
//                   >
//                     Resend OTP
//                   </button>
//                 )}
//               </div>
//             )}

//           </div>

            
//           {/* Security Info Box */}
//           <div style={{
//             backgroundColor: '#EFF6FF',
//             border: '2px solid #BFDBFE',
//             borderRadius: '8px',
//             padding: '12px',
//             display: 'flex',
//             gap: '10px',
//             alignItems: 'start',
//             marginBottom: '25px'
//           }}>
//             <p style={{ fontSize: '13px', color: '#1E40AF', margin: 0, fontFamily: 'Inter, sans-serif' }}>
//               TaxEase is a Government authorized ERI license holder. Your data is 100% secure with TaxEase.
//             </p>
//           </div>

//           {/* Action Buttons */}
//           <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
//             <button
//               onClick={onSkip}
//               style={{
//                 padding: '12px 24px',
//                 border: '2px solid #4A90E2',
//                 backgroundColor: 'white',
//                 color: '#4A90E2',
//                 borderRadius: '8px',
//                 cursor: 'pointer',
//                 fontSize: '15px',
//                 fontWeight: '600',
//                 fontFamily: 'Inter, sans-serif',
//                 transition: 'all 0.3s ease'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.backgroundColor = '#4A90E2';
//                 e.currentTarget.style.color = 'white';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.backgroundColor = 'white';
//                 e.currentTarget.style.color = '#4A90E2';
//               }}
//             >
//               Skip for now
//             </button>
//             <button
//               onClick={handleProceed}
//               style={{
//                 padding: '12px 32px',
//                 border: 'none',
//                 backgroundColor: '#4A90E2',
//                 color: 'white',
//                 borderRadius: '8px',
//                 cursor: 'pointer',
//                 fontSize: '15px',
//                 fontWeight: '600',
//                 fontFamily: 'Inter, sans-serif',
//                 transition: 'all 0.3s ease'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.backgroundColor = '#3B82F6';
//                 e.currentTarget.style.transform = 'translateY(-2px)';
//                 e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.backgroundColor = '#4A90E2';
//                 e.currentTarget.style.transform = 'translateY(0)';
//                 e.currentTarget.style.boxShadow = 'none';
//               }}
//             >
//               Proceed
//             </button>
//           </div>
//         </FormCard>
//       </CenteredContentWrapper>
//     </PageWrapper>
//   );
// };

// export default PanLinkingForm;

