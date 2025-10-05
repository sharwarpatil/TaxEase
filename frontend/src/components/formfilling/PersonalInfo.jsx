import React from 'react';
import { User, CreditCard, Info, AlertTriangle } from 'lucide-react';

const PersonalInfo = ({ formData, setFormData, errors, setErrors }) => {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        marginBottom: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <User size={20} color="#314259" />
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
            Permanent Information
          </h3>
          <AlertTriangle size={18} color="#f97316" />
        </div>
        <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
          Please provide all info as per your government identity documents(PAN, Aadhaar etc.)
        </p>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            Name *
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '5px' }}>First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #D1D5DB',
                  borderRadius: '8px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '5px' }}>Middle Name</label>
              <input
                type="text"
                value={formData.middleName}
                onChange={(e) => handleInputChange('middleName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #D1D5DB',
                  borderRadius: '8px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '5px' }}>Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: errors.lastName ? '2px solid #f97316' : '2px solid #D1D5DB',
                  borderRadius: '8px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
              {errors.lastName && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
                  <AlertTriangle size={14} color="#f97316" />
                  <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
                </div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <Info size={14} color="#94a3b8" />
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              Name should be as per the PAN; 5th character of PAN no. is the first letter of the last name
            </span>
          </div>
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            Date of Birth *
          </label>
          <input
            type="text"
            placeholder="DD/MM/YYYY"
            value={formData.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.dateOfBirth ? '2px solid #f97316' : '2px solid #D1D5DB',
              borderRadius: '8px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
          {errors.dateOfBirth && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
              <AlertTriangle size={14} color="#f97316" />
              <span style={{ fontSize: '12px', color: '#f97316' }}>
                Please enter your date of birth as per your PAN in the format: 25/10/1984
              </span>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <Info size={14} color="#94a3b8" />
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              Specify date in a format like DD/MM/YYYY
            </span>
          </div>
        </div>

        <div>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            Father's Name *
          </label>
          <input
            type="text"
            value={formData.fatherName}
            onChange={(e) => handleInputChange('fatherName', e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #D1D5DB',
              borderRadius: '8px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        marginBottom: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <CreditCard size={20} color="#314259" />
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
            Identification & Contact details
          </h3>
          <AlertTriangle size={18} color="#f97316" />
        </div>
        <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
          To e-file your returns, please provide your Aadhaar, PAN and contact details.
        </p>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            Aadhaar Details *
          </label>
          <input
            type="text"
            placeholder="Enter 12 digit number"
            value={formData.aadhaar}
            onChange={(e) => handleInputChange('aadhaar', e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #D1D5DB',
              borderRadius: '8px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <Info size={14} color="#94a3b8" />
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              Don't remember your Aadhaar number? <a href="#" style={{ color: '#4A90E2', textDecoration: 'none' }}>Search it here</a>
            </span>
          </div>
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            PAN *
          </label>
          <input
            type="text"
            placeholder="Enter 10 digit PAN"
            value={formData.pan}
            onChange={(e) => handleInputChange('pan', e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.pan ? '2px solid #f97316' : '2px solid #D1D5DB',
              borderRadius: '8px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
          {errors.pan && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
              <AlertTriangle size={14} color="#f97316" />
              <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
            </div>
          )}
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            Mobile No *
          </label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <select style={{
              padding: '12px',
              border: '2px solid #D1D5DB',
              borderRadius: '8px',
              fontSize: '14px',
              backgroundColor: 'white'
            }}>
              <option>+91</option>
            </select>
            <input
              type="text"
              placeholder="XXXXXXXXX"
              value={formData.mobile}
              onChange={(e) => handleInputChange('mobile', e.target.value)}
              style={{
                flex: 1,
                padding: '12px',
                border: errors.mobile ? '2px solid #f97316' : '2px solid #D1D5DB',
                borderRadius: '8px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          {errors.mobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
              <AlertTriangle size={14} color="#f97316" />
              <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
            </div>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
            Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: errors.email ? '2px solid #f97316' : '2px solid #D1D5DB',
              borderRadius: '8px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
          {errors.email && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
              <AlertTriangle size={14} color="#f97316" />
              <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
            </div>
          )}
        </div>

        <button style={{
          backgroundColor: 'transparent',
          border: 'none',
          color: '#94a3b8',
          fontSize: '14px',
          cursor: 'pointer',
          padding: '10px 0'
        }}>
          Add Additional Information (Optional) ˅
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{
          padding: '12px 32px',
          backgroundColor: '#4A90E2',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '15px',
          fontWeight: '600',
          cursor: 'pointer',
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
          Go to next
        </button>
      </div>
    </>
  );
};

export default PersonalInfo;