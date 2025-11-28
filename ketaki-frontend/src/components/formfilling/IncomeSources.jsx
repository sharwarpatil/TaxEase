import React, { useState } from 'react';
import { DollarSign, Percent, Home, ChevronUp } from 'lucide-react';

const IncomeSources = ({ onUploadForm16, goBack, goToSaving }) => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [hasHomeLoan, setHasHomeLoan] = useState(null);
  const [homeLoanInterest, setHomeLoanInterest] = useState('');
  
  // Salary form state
  const [salaryData, setSalaryData] = useState({
    employerName: '',
    employerTAN: '',
    totalTDS: '',
    basicSalary: '',
    hraReceived: '',
    otherAllowances: '',
    pfContribution: '',
    professionalTax: '',
    rentPaid: '',
    cityType: 'metro'
  });

  const toggleCard = (cardName) => {
    setExpandedCard(expandedCard === cardName ? null : cardName);
  };

  const handleSalaryChange = (field, value) => {
    setSalaryData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* ---------------- SALARY INCOME CARD (EXPANDABLE) ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}>
        
        {/* TOP ROW - Always visible */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={iconBox}>
            <DollarSign size={26} color="#3B82F6" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>Salary Income</h3>
            <p style={descStyle}>
              Add details manually or Upload Form 16 to auto-fill your salary details. 
              You can add salary income from multiple jobs as well.
            </p>
          </div>

          <div style={buttonStack}>
            <button 
              onClick={onUploadForm16}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              Upload
            </button>

            <button 
              onClick={() => toggleCard('salary')}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              {expandedCard === 'salary' ? 'Hide' : 'Fill Manually'}
            </button>
          </div>
        </div>

        {/* EXPANDED CONTENT - Animated */}
        <div style={{
          maxHeight: expandedCard === 'salary' ? '1200px' : '0',
          opacity: expandedCard === 'salary' ? 1 : 0,
          transition: 'all 0.4s ease',
          overflow: 'hidden'
        }}>
          {expandedCard === 'salary' && (
            <>
              <hr style={{ 
                border: 'none', 
                borderTop: '1px solid #E5E7EB', 
                margin: '20px 0' 
              }} />

              {/* 1. EMPLOYER DETAILS */}
              <div style={{ marginBottom: '30px' }}>
                <h4 style={sectionHeadingStyle}>1. Employer Details</h4>

                <div style={{ marginBottom: '20px' }}>
                  <label style={inputLabelStyle}>Employer Name</label>
                  <input
                    type="text"
                    placeholder="e.g., ABC Technologies Pvt Ltd"
                    value={salaryData.employerName}
                    onChange={(e) => handleSalaryChange('employerName', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={inputLabelStyle}>
                    Employer TAN 
                    <a 
                      href="#" 
                      style={{ 
                        fontSize: '12px', 
                        color: '#94A3B8', 
                        fontStyle: 'italic', 
                        marginLeft: '8px',
                        textDecoration: 'none'
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        alert('TAN image will open here');
                      }}
                    >
                      (read more)
                    </a>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., DELM12345E"
                    value={salaryData.employerTAN}
                    onChange={(e) => handleSalaryChange('employerTAN', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>Total TDS Deducted (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 25000"
                    value={salaryData.totalTDS}
                    onChange={(e) => handleSalaryChange('totalTDS', e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* 2. SALARY BREAKDOWN */}
              <div style={{ marginBottom: '30px' }}>
                <h4 style={sectionHeadingStyle}>2. Salary Breakdown</h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={inputLabelStyle}>Basic Salary (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 500000"
                      value={salaryData.basicSalary}
                      onChange={(e) => handleSalaryChange('basicSalary', e.target.value)}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={inputLabelStyle}>HRA Received (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 120000"
                      value={salaryData.hraReceived}
                      onChange={(e) => handleSalaryChange('hraReceived', e.target.value)}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={inputLabelStyle}>Other Allowances (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 50000"
                      value={salaryData.otherAllowances}
                      onChange={(e) => handleSalaryChange('otherAllowances', e.target.value)}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={inputLabelStyle}>Employee PF Contribution (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 18000"
                      value={salaryData.pfContribution}
                      onChange={(e) => handleSalaryChange('pfContribution', e.target.value)}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={inputLabelStyle}>Professional Tax (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 2400"
                      value={salaryData.professionalTax}
                      onChange={(e) => handleSalaryChange('professionalTax', e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* 3. HRA EXEMPTION (Conditional) */}
              {salaryData.hraReceived && parseFloat(salaryData.hraReceived) > 0 && (
                <div style={{ marginBottom: '30px', animation: 'fadeIn 0.3s ease' }}>
                  <h4 style={sectionHeadingStyle}>3. HRA Exemption Inputs</h4>
                  <p style={{ 
                    fontSize: '13px', 
                    color: '#64748B', 
                    marginBottom: '15px',
                    margin: '0 0 15px 0',
                    fontStyle: 'italic'
                  }}>
                    Required to calculate HRA exemption
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div>
                      <label style={inputLabelStyle}>Rent Paid (₹)</label>
                      <input
                        type="text"
                        placeholder="e.g., 180000"
                        value={salaryData.rentPaid}
                        onChange={(e) => handleSalaryChange('rentPaid', e.target.value)}
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label style={inputLabelStyle}>City Type</label>
                      <select
                        value={salaryData.cityType}
                        onChange={(e) => handleSalaryChange('cityType', e.target.value)}
                        style={{
                          ...inputStyle,
                          cursor: 'pointer'
                        }}
                      >
                        <option value="metro">Metro City</option>
                        <option value="non-metro">Non-Metro City</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. AUTO-APPLIED BY SYSTEM */}
                <div style={{
                  backgroundColor: '#F0F9FF',
                  border: '1px solid #BFDBFE',
                  borderRadius: '8px',
                  padding: '20px',
                  marginTop: '20px'
                }}>
                  <h4 style={{ 
                    fontSize: '15px', 
                    fontWeight: '600', 
                    color: '#1E40AF', 
                    marginBottom: '10px' 
                  }}>
                    Auto-Applied Deductions
                  </h4>

                  <div style={{ 
                    fontSize: '14px', 
                    color: '#1E40AF', 
                    lineHeight: '1.4'   // reduced spacing
                  }}>
                    <p style={{ margin: '3px 0' }}>• Standard Deduction = ₹50,000</p>

                    <p style={{ margin: '3px 0' }}>
                      • Professional Tax = ₹{salaryData.professionalTax || '0'}
                    </p>

                    <p style={{ margin: '3px 0' }}>
                      • PF Contribution = ₹{salaryData.pfContribution || '0'}
                    </p>
                  </div>
                </div>

            </>
          )}
        </div>
      </div>

      {/* ---------------- INTEREST INCOME CARD (EXPANDABLE) ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}>
        
        {/* TOP ROW - Always visible */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={iconBox}>
            <Percent size={26} color="#3B82F6" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>Interest Income</h3>
            <p style={descStyle}>
              Interest earned from Savings Bank, FDs, Post Office Deposits, P2P, Bonds etc.
            </p>
          </div>

          <div style={buttonStack}>
            <button 
              onClick={() => toggleCard('interest')}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              {expandedCard === 'interest' ? <ChevronUp size={16} /> : 'Add Details'}
            </button>
          </div>
        </div>

        {/* EXPANDED CONTENT - Animated */}
        <div style={{
          maxHeight: expandedCard === 'interest' ? '600px' : '0',
          opacity: expandedCard === 'interest' ? 1 : 0,
          transition: 'all 0.4s ease',
          overflow: 'hidden'
        }}>
          {expandedCard === 'interest' && (
            <>
              <hr style={{ 
                border: 'none', 
                borderTop: '1px solid #E5E7EB', 
                margin: '20px 0' 
              }} />

              {/* SAVINGS BANK SECTION */}
              <div style={{ marginBottom: '30px' }}>
                <h4 style={{ 
                  fontSize: '15px', 
                  fontWeight: '600', 
                  color: '#314259', 
                  marginBottom: '8px' 
                }}>
                  Interest from Savings Bank
                </h4>
                <p style={{ 
                  fontSize: '13px',
                  color: '#64748B',
                  margin: '4px 0 12px 0',
                  fontStyle: 'italic'
                }}>
                  Add interest earned from Savings Bank or Post Office Bank Account
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={inputLabelStyle}>Bank Name</label>
                    <input
                      type="text"
                      placeholder="e.g., SBI, HDFC"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={inputLabelStyle}>Amount (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 5000"
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* FIXED DEPOSITS SECTION */}
              <div>
                <h4 style={{ 
                  fontSize: '15px', 
                  fontWeight: '600', 
                  color: '#314259', 
                  marginBottom: '8px' 
                }}>
                  Interest from Fixed Deposits
                </h4>
                <p style={{ 
                  fontSize: '13px', 
                  color: '#64748B', 
                  marginBottom: '15px',
                  margin: '0 0 15px 0'
                }}>
                  Add interest earned from any fixed deposits including Post Office FDs
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={inputLabelStyle}>FD Source/Bank Name</label>
                    <input
                      type="text"
                      placeholder="e.g., ICICI Bank"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={inputLabelStyle}>Amount (₹)</label>
                    <input
                      type="text"
                      placeholder="e.g., 12000"
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------------- HOUSE PROPERTY CARD (EXPANDABLE) ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}>
        
        {/* TOP ROW - Always visible */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={iconBox}>
            <Home size={26} color="#3B82F6" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>House Property (Optional)</h3>
            <p style={descStyle}>
              Add details for one self-occupied property. Simple ITR-1 information only.
            </p>
          </div>

          <div style={buttonStack}>
            <button 
              onClick={() => toggleCard('house')}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              {expandedCard === 'house' ? <ChevronUp size={16} /> : 'Add Details'}
            </button>
          </div>
        </div>

        {/* EXPANDED CONTENT - Animated */}
        <div style={{
          maxHeight: expandedCard === 'house' ? '400px' : '0',
          opacity: expandedCard === 'house' ? 1 : 0,
          transition: 'all 0.4s ease',
          overflow: 'hidden'
        }}>
          {expandedCard === 'house' && (
            <>
              <hr style={{ 
                border: 'none', 
                borderTop: '1px solid #E5E7EB', 
                margin: '20px 0' 
              }} />

              {/* Question */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ 
                  fontSize: '15px', 
                  fontWeight: '600', 
                  color: '#314259', 
                  display: 'block', 
                  marginBottom: '15px' 
                }}>
                  Do you have a home loan on your self-occupied house?
                </label>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <label style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#314259'
                  }}>
                    <input
                      type="radio"
                      name="homeLoan"
                      value="yes"
                      checked={hasHomeLoan === 'yes'}
                      onChange={(e) => setHasHomeLoan(e.target.value)}
                      style={{ marginRight: '8px', cursor: 'pointer' }}
                    />
                    Yes
                  </label>

                  <label style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#314259'
                  }}>
                    <input
                      type="radio"
                      name="homeLoan"
                      value="no"
                      checked={hasHomeLoan === 'no'}
                      onChange={(e) => setHasHomeLoan(e.target.value)}
                      style={{ marginRight: '8px', cursor: 'pointer' }}
                    />
                    No
                  </label>
                </div>
              </div>

              {/* Conditional Input - Only if YES */}
              {hasHomeLoan === 'yes' && (
                <div style={{
                  animation: 'fadeIn 0.3s ease',
                  marginTop: '15px'
                }}>
                  <label style={{ 
                    fontSize: '14px', 
                    fontWeight: '500', 
                    color: '#314259', 
                    display: 'block', 
                    marginBottom: '8px' 
                  }}>
                    Home Loan Interest Paid (₹)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 150000"
                    value={homeLoanInterest}
                    onChange={(e) => setHomeLoanInterest(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #D1D5DB',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box'
                    }}
                  />
                  <p style={{ 
                    fontSize: '12px', 
                    color: '#64748B', 
                    marginTop: '6px',
                    margin: '6px 0 0 0'
                  }}>
                    Deductible under section 24(b), max ₹2,00,000
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ---------- BOTTOM NAV: BACK + PROCEED ---------- */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '20px'
      }}>
        <button
          style={backButton}
          onClick={goBack}
          onMouseEnter={(e) => primaryEnter(e)}
          onMouseLeave={(e) => primaryLeave(e)}
        >
          Back
        </button>

        <button
          style={proceedButton}
          onClick={goToSaving}
          onMouseEnter={(e) => primaryEnter(e)}
          onMouseLeave={(e) => primaryLeave(e)}
        >
          Proceed
        </button>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

// -------------------- STYLES --------------------

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '12px',
  padding: '25px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  border: '1px solid #E5E7EB',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '20px'
};

const iconBox = {
  width: '50px',
  height: '50px',
  backgroundColor: '#DBEAFE',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
};

const titleStyle = {
  fontSize: '17px',
  fontWeight: '600',
  color: '#314259',
  marginBottom: '6px'
};

const descStyle = {
  fontSize: '14px',
  color: '#64748B',
  margin: 0,
  lineHeight: '1.4'
};

const buttonStack = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '102px'
};

const smallButton = {
  padding: '8px 8px',
  border: '2px solid #4A90E2',
  backgroundColor: 'white',
  color: '#4A90E2',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: '600',
  transition: '0.2s',
  width: '100%',
  textAlign: 'center',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const smallEnter = (e) => {
  e.currentTarget.style.backgroundColor = '#4A90E2';
  e.currentTarget.style.color = 'white';
};

const smallLeave = (e) => {
  e.currentTarget.style.backgroundColor = 'white';
  e.currentTarget.style.color = '#4A90E2';
};

const proceedButton = {
  padding: '12px 32px',
  backgroundColor: '#4A90E2',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: '0.3s'
};

const backButton = {
  padding: '12px 32px',
  backgroundColor: '#6B7280',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: '0.3s'
};

const primaryEnter = (e) => {
  e.currentTarget.style.transform = 'translateY(-2px)';
  e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.45)';
};

const primaryLeave = (e) => {
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = 'none';
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '2px solid #D1D5DB',
  borderRadius: '8px',
  fontSize: '14px',
  boxSizing: 'border-box'
};

const inputLabelStyle = {
  fontSize: '14px',
  fontWeight: '500',
  color: '#314259',
  display: 'block',
  marginBottom: '8px'
};

const sectionHeadingStyle = {
  fontSize: '16px',
  fontWeight: '600',
  color: '#314259',
  marginBottom: '15px'
};

export default IncomeSources;







// v3
// import React, { useState } from 'react';
// import { DollarSign, Percent, Home, ChevronUp } from 'lucide-react';

// const IncomeSources = ({ onUploadForm16, goBack, goToSaving }) => {
//   const [expandedCard, setExpandedCard] = useState(null);
//   const [hasHomeLoan, setHasHomeLoan] = useState(null);
//   const [homeLoanInterest, setHomeLoanInterest] = useState('');

//   const toggleCard = (cardName) => {
//     setExpandedCard(expandedCard === cardName ? null : cardName);
//   };

//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

//       {/* ---------------- SALARY INCOME CARD ---------------- */}
//       <div style={cardStyle}>
//         <div style={iconBox}>
//           <DollarSign size={26} color="#3B82F6" />
//         </div>

//         <div style={{ flex: 1 }}>
//           <h3 style={titleStyle}>Salary Income</h3>
//           <p style={descStyle}>
//             Add details manually or Upload Form 16 to auto-fill your salary details. 
//             You can add salary income from multiple jobs as well.
//           </p>
//         </div>

//         <div style={buttonStack}>
//           <button 
//             onClick={onUploadForm16}
//             style={smallButton}
//             onMouseEnter={(e) => smallEnter(e)}
//             onMouseLeave={(e) => smallLeave(e)}
//           >
//             Upload
//           </button>


//           <button 
//             style={smallButton}
//             onMouseEnter={(e) => smallEnter(e)}
//             onMouseLeave={(e) => smallLeave(e)}
//           >
//             Fill Manually
//           </button>
//         </div>
//       </div>

//       {/* ---------------- INTEREST INCOME CARD (EXPANDABLE) ---------------- */}
//       <div style={{
//         ...cardStyle,
//         flexDirection: 'column',
//         alignItems: 'stretch',
//         transition: 'all 0.3s ease',
//         overflow: 'hidden'
//       }}>
        
//         {/* TOP ROW - Always visible */}
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
//           <div style={iconBox}>
//             <Percent size={26} color="#3B82F6" />
//           </div>

//           <div style={{ flex: 1 }}>
//             <h3 style={titleStyle}>Interest Income</h3>
//             <p style={descStyle}>
//               Interest earned from Savings Bank, FDs, Post Office Deposits, P2P, Bonds etc.
//             </p>
//           </div>

//           <div style={buttonStack}>
//             <button 
//               onClick={() => toggleCard('interest')}
//               style={smallButton}
//               onMouseEnter={(e) => smallEnter(e)}
//               onMouseLeave={(e) => smallLeave(e)}
//             >
//               {expandedCard === 'interest' ? 'Hide' : 'Add Details'}
//             </button>
//           </div>
//         </div>

//         {/* EXPANDED CONTENT - Animated */}
//         <div style={{
//           maxHeight: expandedCard === 'interest' ? '600px' : '0',
//           opacity: expandedCard === 'interest' ? 1 : 0,
//           transition: 'all 0.4s ease',
//           overflow: 'hidden'
//         }}>
//           {expandedCard === 'interest' && (
//             <>
//               <hr style={{ 
//                 border: 'none', 
//                 borderTop: '1px solid #E5E7EB', 
//                 margin: '20px 0' 
//               }} />

//               {/* SAVINGS BANK SECTION */}
//               <div style={{ marginBottom: '30px' }}>
//                 <h4 style={{ 
//                   fontSize: '15px', 
//                   fontWeight: '600', 
//                   color: '#314259', 
//                   marginBottom: '8px' 
//                 }}>
//                   Interest from Savings Bank
//                 </h4>
//                 <p style={{ 
//                   fontSize: '13px',
//                   color: '#64748B',
//                   margin: '4px 0 12px 0',
//                   fontStyle: 'italic'
//                 }}>
//                   Add interest earned from Savings Bank or Post Office Bank Account
//                 </p>

//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
//                   <div>
//                     <label style={inputLabelStyle}>Bank Name</label>
//                     <input
//                       type="text"
//                       placeholder="e.g., SBI, HDFC"
//                       style={inputStyle}
//                     />
//                   </div>
//                   <div>
//                     <label style={inputLabelStyle}>Amount (₹)</label>
//                     <input
//                       type="text"
//                       placeholder="e.g., 5000"
//                       style={inputStyle}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* FIXED DEPOSITS SECTION */}
//               <div>
//                 <h4 style={{ 
//                   fontSize: '15px', 
//                   fontWeight: '600', 
//                   color: '#314259', 
//                   marginBottom: '8px' 
//                 }}>
//                   Interest from Fixed Deposits
//                 </h4>
//                 <p style={{ 
//                   fontSize: '13px', 
//                   color: '#64748B', 
//                   marginBottom: '15px',
//                   margin: '0 0 15px 0'
//                 }}>
//                   Add interest earned from any fixed deposits including Post Office FDs
//                 </p>

//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
//                   <div>
//                     <label style={inputLabelStyle}>FD Source/Bank Name</label>
//                     <input
//                       type="text"
//                       placeholder="e.g., ICICI Bank"
//                       style={inputStyle}
//                     />
//                   </div>
//                   <div>
//                     <label style={inputLabelStyle}>Amount (₹)</label>
//                     <input
//                       type="text"
//                       placeholder="e.g., 12000"
//                       style={inputStyle}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* ---------------- HOUSE PROPERTY CARD (EXPANDABLE) ---------------- */}
//       <div style={{
//         ...cardStyle,
//         flexDirection: 'column',
//         alignItems: 'stretch',
//         transition: 'all 0.3s ease',
//         overflow: 'hidden'
//       }}>
        
//         {/* TOP ROW - Always visible */}
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
//           <div style={iconBox}>
//             <Home size={26} color="#3B82F6" />
//           </div>

//           <div style={{ flex: 1 }}>
//             <h3 style={titleStyle}>House Property (Optional)</h3>
//             <p style={descStyle}>
//               Add details for one self-occupied property. Simple ITR-1 information only.
//             </p>
//           </div>

//           <div style={buttonStack}>
//             <button 
//               onClick={() => toggleCard('house')}
//               style={smallButton}
//               onMouseEnter={(e) => smallEnter(e)}
//               onMouseLeave={(e) => smallLeave(e)}
//             >
//               {expandedCard === 'house' ? 'Hide' : 'Add Details'}
//             </button>
//           </div>
//         </div>

//         {/* EXPANDED CONTENT - Animated */}
//         <div style={{
//           maxHeight: expandedCard === 'house' ? '400px' : '0',
//           opacity: expandedCard === 'house' ? 1 : 0,
//           transition: 'all 0.4s ease',
//           overflow: 'hidden'
//         }}>
//           {expandedCard === 'house' && (
//             <>
//               <hr style={{ 
//                 border: 'none', 
//                 borderTop: '1px solid #E5E7EB', 
//                 margin: '20px 0' 
//               }} />

//               {/* Question */}
//               <div style={{ marginBottom: '20px' }}>
//                 <label style={{ 
//                   fontSize: '15px', 
//                   fontWeight: '600', 
//                   color: '#314259', 
//                   display: 'block', 
//                   marginBottom: '15px' 
//                 }}>
//                   Do you have a home loan on your self-occupied house?
//                 </label>

//                 <div style={{ display: 'flex', gap: '15px' }}>
//                   <label style={{ 
//                     display: 'flex', 
//                     alignItems: 'center', 
//                     cursor: 'pointer',
//                     fontSize: '14px',
//                     color: '#314259'
//                   }}>
//                     <input
//                       type="radio"
//                       name="homeLoan"
//                       value="yes"
//                       checked={hasHomeLoan === 'yes'}
//                       onChange={(e) => setHasHomeLoan(e.target.value)}
//                       style={{ marginRight: '8px', cursor: 'pointer' }}
//                     />
//                     Yes
//                   </label>

//                   <label style={{ 
//                     display: 'flex', 
//                     alignItems: 'center', 
//                     cursor: 'pointer',
//                     fontSize: '14px',
//                     color: '#314259'
//                   }}>
//                     <input
//                       type="radio"
//                       name="homeLoan"
//                       value="no"
//                       checked={hasHomeLoan === 'no'}
//                       onChange={(e) => setHasHomeLoan(e.target.value)}
//                       style={{ marginRight: '8px', cursor: 'pointer' }}
//                     />
//                     No
//                   </label>
//                 </div>
//               </div>

//               {/* Conditional Input - Only if YES */}
//               {hasHomeLoan === 'yes' && (
//                 <div style={{
//                   animation: 'fadeIn 0.3s ease',
//                   marginTop: '15px'
//                 }}>
//                   <label style={{ 
//                     fontSize: '14px', 
//                     fontWeight: '500', 
//                     color: '#314259', 
//                     display: 'block', 
//                     marginBottom: '8px' 
//                   }}>
//                     Home Loan Interest Paid (₹)
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="e.g., 150000"
//                     value={homeLoanInterest}
//                     onChange={(e) => setHomeLoanInterest(e.target.value)}
//                     style={{
//                       width: '100%',
//                       padding: '12px',
//                       border: '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       boxSizing: 'border-box'
//                     }}
//                   />
//                   <p style={{ 
//                     fontSize: '12px', 
//                     color: '#64748B', 
//                     marginTop: '6px',
//                     margin: '6px 0 0 0'
//                   }}>
//                     Deductible under section 24(b), max ₹2,00,000
//                   </p>
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       </div>

//       {/* ---------- BOTTOM NAV: BACK + PROCEED ---------- */}
//       <div style={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         marginTop: '20px'
//       }}>

//         <button
//           style={backButton}
//           onClick={goBack}
//           onMouseEnter={(e) => primaryEnter(e)}
//           onMouseLeave={(e) => primaryLeave(e)}
//         >
//           Back
//         </button>

//         <button
//           style={proceedButton}
//           onClick={goToSaving}
//           onMouseEnter={(e) => primaryEnter(e)}
//           onMouseLeave={(e) => primaryLeave(e)}
//         >
//           Proceed
//         </button>

//       </div>


//       <style>
//         {`
//           @keyframes fadeIn {
//             from {
//               opacity: 0;
//               transform: translateY(-10px);
//             }
//             to {
//               opacity: 1;
//               transform: translateY(0);
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// // -------------------- STYLES --------------------

// const cardStyle = {
//   backgroundColor: 'white',
//   borderRadius: '12px',
//   padding: '25px',
//   boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//   border: '1px solid #E5E7EB',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'space-between',
//   gap: '20px'
// };

// const iconBox = {
//   width: '50px',
//   height: '50px',
//   backgroundColor: '#DBEAFE',
//   borderRadius: '12px',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
//   flexShrink: 0
// };

// const titleStyle = {
//   fontSize: '17px',
//   fontWeight: '600',
//   color: '#314259',
//   marginBottom: '6px'
// };

// const descStyle = {
//   fontSize: '14px',
//   color: '#64748B',
//   margin: 0,
//   lineHeight: '1.4'
// };

// const buttonStack = {
//   display: 'flex',
//   flexDirection: 'column',
//   gap: '8px',
//   width: '102px'
// };

// const smallButton = {
//   padding: '8px 8px',
//   border: '2px solid #4A90E2',
//   backgroundColor: 'white',
//   color: '#4A90E2',
//   borderRadius: '6px',
//   cursor: 'pointer',
//   fontSize: '13px',
//   fontWeight: '600',
//   transition: '0.2s',
//   width: '100%',
//   textAlign: 'center'
// };

// const smallEnter = (e) => {
//   e.currentTarget.style.backgroundColor = '#4A90E2';
//   e.currentTarget.style.color = 'white';
// };

// const smallLeave = (e) => {
//   e.currentTarget.style.backgroundColor = 'white';
//   e.currentTarget.style.color = '#4A90E2';
// };

// const proceedButton = {
//   padding: '12px 32px',
//   backgroundColor: '#4A90E2',
//   color: 'white',
//   border: 'none',
//   borderRadius: '8px',
//   fontSize: '15px',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: '0.3s'
// };

// const backButton = {
//   padding: '12px 32px',
//   backgroundColor: '#6B7280',
//   color: 'white',
//   border: 'none',
//   borderRadius: '8px',
//   fontSize: '15px',
//   fontWeight: '600',
//   cursor: 'pointer',
//   transition: '0.3s'
// };

// const primaryEnter = (e) => {
//   e.currentTarget.style.transform = 'translateY(-2px)';
//   e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.45)';
// };

// const primaryLeave = (e) => {
//   e.currentTarget.style.transform = 'translateY(0)';
//   e.currentTarget.style.boxShadow = 'none';
// };

// const inputStyle = {
//   width: '100%',
//   padding: '12px',
//   border: '2px solid #D1D5DB',
//   borderRadius: '8px',
//   fontSize: '14px',
//   boxSizing: 'border-box'
// };

// const inputLabelStyle = {
//   fontSize: '14px',
//   fontWeight: '500',
//   color: '#314259',
//   display: 'block',
//   marginBottom: '8px'
// };

// export default IncomeSources;



