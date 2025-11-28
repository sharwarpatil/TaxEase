import React, { useState } from 'react';
import { Shield, Heart, PiggyBank, Wallet, ChevronUp } from 'lucide-react';

const TaxSaving = ({ goBack, goToSummary }) => {
  const [expandedCard, setExpandedCard] = useState(null);
  
  // State for all tax saving sections
  const [section80C, setSection80C] = useState({
    lic: '',
    ppf: '',
    elss: '',
    tuitionFees: '',
    epfVpf: '',
    homeLoanPrincipal: '',
    taxSavingFD: ''
  });

  const [section80D, setSection80D] = useState({
    selfFamily: '',
    parents: '',
    preventiveCheckup: ''
  });

  const [section80CCD, setSection80CCD] = useState({
    nps: ''
  });

  const toggleCard = (cardName) => {
    setExpandedCard(expandedCard === cardName ? null : cardName);
  };

  const handle80CChange = (field, value) => {
    setSection80C(prev => ({ ...prev, [field]: value }));
  };

  const handle80DChange = (field, value) => {
    setSection80D(prev => ({ ...prev, [field]: value }));
  };

  const handle80CCDChange = (field, value) => {
    setSection80CCD(prev => ({ ...prev, [field]: value }));
  };

  // Calculate total for 80C
  const total80C = Object.values(section80C).reduce((sum, val) => sum + (parseFloat(val) || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* ---------------- SECTION 80C CARD ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={iconBox}>
            <Shield size={26} color="#3B82F6" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>Section 80C (₹1,50,000 limit)</h3>
            <p style={descStyle}>
              Popular tax-saving investments like LIC, PPF, ELSS, EPF/VPF, children's tuition fees, home loan principal, and tax-saving FDs qualify for deduction up to ₹1.5 lakh.
            </p>
          </div>

          <div style={buttonStack}>
            <button 
              onClick={() => toggleCard('80c')}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              {expandedCard === '80c' ? <ChevronUp size={16} /> : 'Add Details'}
            </button>
          </div>
        </div>

        <div style={{
          maxHeight: expandedCard === '80c' ? '800px' : '0',
          opacity: expandedCard === '80c' ? 1 : 0,
          transition: 'all 0.4s ease',
          overflow: 'hidden'
        }}>
          {expandedCard === '80c' && (
            <>
              <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '20px 0' }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={inputLabelStyle}>LIC Premium (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 20000"
                    value={section80C.lic}
                    onChange={(e) => handle80CChange('lic', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>PPF Contribution (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 50000"
                    value={section80C.ppf}
                    onChange={(e) => handle80CChange('ppf', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>ELSS Investment (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 30000"
                    value={section80C.elss}
                    onChange={(e) => handle80CChange('elss', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>Children Tuition Fees (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 25000"
                    value={section80C.tuitionFees}
                    onChange={(e) => handle80CChange('tuitionFees', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>EPF/VPF Contribution (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 18000"
                    value={section80C.epfVpf}
                    onChange={(e) => handle80CChange('epfVpf', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>Home Loan Principal (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 50000"
                    value={section80C.homeLoanPrincipal}
                    onChange={(e) => handle80CChange('homeLoanPrincipal', e.target.value)}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={inputLabelStyle}>Tax-Saving FD (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 10000"
                    value={section80C.taxSavingFD}
                    onChange={(e) => handle80CChange('taxSavingFD', e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: total80C > 150000 ? '#FEF2F2' : '#F0F9FF',
                border: `1px solid ${total80C > 150000 ? '#FECACA' : '#BFDBFE'}`,
                borderRadius: '8px'
              }}>
                <p style={{ 
                  fontSize: '14px', 
                  color: total80C > 150000 ? '#991B1B' : '#1E40AF',
                  margin: 0,
                  fontWeight: '600'
                }}>
                  Total 80C: ₹{total80C.toLocaleString()} 
                  {total80C > 150000 && ' (Exceeds ₹1,50,000 limit)'}
                  {total80C <= 150000 && total80C > 0 && ' ✓'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------------- SECTION 80D CARD ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={iconBox}>
            <Heart size={26} color="#EC4899" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>Section 80D (Medical Insurance)</h3>
            <p style={descStyle}>
              Health insurance premiums for self, family, and parents qualify for deduction. Up to ₹25,000 for self/family, ₹50,000 for senior citizen parents, plus ₹5,000 for preventive health checkup.
            </p>
          </div>

          <div style={buttonStack}>
            <button 
              onClick={() => toggleCard('80d')}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              {expandedCard === '80d' ? <ChevronUp size={16} /> : 'Add Details'}
            </button>
          </div>
        </div>

        <div style={{
          maxHeight: expandedCard === '80d' ? '400px' : '0',
          opacity: expandedCard === '80d' ? 1 : 0,
          transition: 'all 0.4s ease',
          overflow: 'hidden'
        }}>
          {expandedCard === '80d' && (
            <>
              <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '20px 0' }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label style={inputLabelStyle}>Self + Family Premium (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 15000"
                    value={section80D.selfFamily}
                    onChange={(e) => handle80DChange('selfFamily', e.target.value)}
                    style={inputStyle}
                  />
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '5px 0 0 0' }}>
                    Max ₹25,000 (₹50,000 if senior citizen)
                  </p>
                </div>

                <div>
                  <label style={inputLabelStyle}>Parents Premium (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 20000"
                    value={section80D.parents}
                    onChange={(e) => handle80DChange('parents', e.target.value)}
                    style={inputStyle}
                  />
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '5px 0 0 0' }}>
                    Max ₹25,000 (₹50,000 if senior citizen)
                  </p>
                </div>

                <div>
                  <label style={inputLabelStyle}>Preventive Health Checkup (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g., 5000"
                    value={section80D.preventiveCheckup}
                    onChange={(e) => handle80DChange('preventiveCheckup', e.target.value)}
                    style={inputStyle}
                  />
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '5px 0 0 0' }}>
                    Max ₹5,000 (included in above limits)
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------------- SECTION 80CCD(1B) CARD ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={iconBox}>
            <PiggyBank size={26} color="#10B981" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>Section 80CCD(1B) - NPS</h3>
            <p style={descStyle}>
              Additional ₹50,000 deduction for National Pension System (NPS) contributions over and above the ₹1.5 lakh limit of Section 80C.
            </p>
          </div>

          <div style={buttonStack}>
            <button 
              onClick={() => toggleCard('80ccd')}
              style={smallButton}
              onMouseEnter={(e) => smallEnter(e)}
              onMouseLeave={(e) => smallLeave(e)}
            >
              {expandedCard === '80ccd' ? <ChevronUp size={16} /> : 'Add Details'}
            </button>
          </div>
        </div>

        <div style={{
          maxHeight: expandedCard === '80ccd' ? '200px' : '0',
          opacity: expandedCard === '80ccd' ? 1 : 0,
          transition: 'all 0.4s ease',
          overflow: 'hidden'
        }}>
          {expandedCard === '80ccd' && (
            <>
              <hr style={{ border: 'none', borderTop: '1px solid #E5E7EB', margin: '20px 0' }} />

              <div>
                <label style={inputLabelStyle}>NPS Contribution (₹)</label>
                <input
                  type="text"
                  placeholder="e.g., 50000"
                  value={section80CCD.nps}
                  onChange={(e) => handle80CCDChange('nps', e.target.value)}
                  style={inputStyle}
                />
                <p style={{ fontSize: '12px', color: '#64748B', margin: '5px 0 0 0' }}>
                  Maximum deduction: ₹50,000
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ---------------- SECTION 80TTA CARD ---------------- */}
      <div style={{
        ...cardStyle,
        flexDirection: 'column',
        alignItems: 'stretch',
        backgroundColor: '#F9FAFB'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{...iconBox, backgroundColor: '#E0E7FF'}}>
            <Wallet size={26} color="#6366F1" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={titleStyle}>Section 80TTA (Auto-Applied)</h3>
            <p style={descStyle}>
              Deduction on savings account interest up to ₹10,000 is automatically applied from your Interest Income section. No manual entry needed.
            </p>
          </div>

          <div style={{
            padding: '10px 20px',
            backgroundColor: '#10B981',
            color: 'white',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: '600'
          }}>
            Auto-Applied
          </div>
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
          onClick={goToSummary}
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

export default TaxSaving;