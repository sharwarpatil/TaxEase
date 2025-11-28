import React, { useEffect } from 'react';
import { User, CreditCard, Info, AlertTriangle, MapPin } from 'lucide-react';

const PersonalInfo = ({ formData, setFormData, errors, setErrors, goToIncome }) => {
  
  // Debug: Log when component mounts and when formData changes
  useEffect(() => {
    console.log('📋 PersonalInfo received formData:', formData);
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <>
      {/* ----------------- PERMANENT INFORMATION ----------------- */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        marginBottom: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB'
      }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <User size={20} color="#314259" />
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
            Permanent Information
          </h3>
          <AlertTriangle size={18} color="#f97316" />
        </div>

        <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
          Please provide all info as per your government identity documents (PAN, Aadhaar etc.)
        </p>

        {/* Debug Display
        <div style={{
          backgroundColor: '#FEF3C7',
          padding: '10px',
          borderRadius: '6px',
          marginBottom: '15px',
          fontSize: '11px',
          fontFamily: 'monospace'
        }}>
          <strong>Debug - Form Data:</strong><br/>
          First Name: {formData.firstName || '(empty)'}<br/>
          Last Name: {formData.lastName || '(empty)'}<br/>
          PAN: {formData.pan || '(empty)'}
        </div> */}

        {/* Name */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Name *</label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
            <div>
              <label style={subLabel}>First Name</label>
              <input
                type="text"
                value={formData.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                style={inputNormal}
              />
            </div>

            <div>
              <label style={subLabel}>Middle Name</label>
              <input
                type="text"
                value={formData.middleName || ''}
                onChange={(e) => handleInputChange('middleName', e.target.value)}
                style={inputNormal}
              />
            </div>

            <div>
              <label style={subLabel}>Last Name</label>
              <input
                type="text"
                value={formData.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                style={{
                  ...inputNormal,
                  border: errors.lastName ? '2px solid #f97316' : '2px solid #D1D5DB'
                }}
              />
              {errors.lastName && <ErrorText text="Please fill this field." />}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <Info size={14} color="#94a3b8" />
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              Name should be as per PAN
            </span>
          </div>
        </div>

        {/* DOB */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Date of Birth *</label>
          <input
            type="text"
            placeholder="DD/MM/YYYY"
            value={formData.dateOfBirth || ''}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            style={{
              ...inputNormal,
              border: errors.dateOfBirth ? '2px solid #f97316' : '2px solid #D1D5DB',
            }}
          />

          {errors.dateOfBirth && (
            <ErrorText text="Please enter your date of birth as per your PAN in the format: 25/10/1984" />
          )}
        </div>

        {/* Father's Name */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Father's Name *</label>
          <input
            type="text"
            value={formData.fatherName || ''}
            onChange={(e) => handleInputChange('fatherName', e.target.value)}
            style={inputNormal}
          />
        </div>
      </div>

      {/* ----------------- IDENTIFICATION & CONTACT ----------------- */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        marginBottom: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB'
      }}>

        {/* Header */}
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

        {/* Aadhaar */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Aadhaar Details *</label>
          <input
            type="text"
            placeholder="Enter 12 digit number"
            value={formData.aadhaar || ''}
            onChange={(e) => handleInputChange('aadhaar', e.target.value)}
            style={inputNormal}
          />
        </div>

        {/* PAN */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>PAN *</label>
          <input
            type="text"
            placeholder="Enter 10 digit PAN"
            value={formData.pan || ''}
            onChange={(e) => handleInputChange('pan', e.target.value)}
            style={{
              ...inputNormal,
              border: errors.pan ? '2px solid #f97316' : '2px solid #D1D5DB'
            }}
          />
          {errors.pan && <ErrorText text="Please fill this field." />}
        </div>

        {/* Mobile */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Mobile No *</label>

          <div style={{ display: 'flex', gap: '10px' }}>
            <select style={{ ...inputNormal, flex: '0 0 90px' }}>
              <option>+91</option>
            </select>

            <input
              type="text"
              placeholder="XXXXXXXXXX"
              value={formData.mobile || ''}
              onChange={(e) => handleInputChange('mobile', e.target.value)}
              style={{
                ...inputNormal,
                border: errors.mobile ? '2px solid #f97316' : '2px solid #D1D5DB',
                flex: 1
              }}
            />
          </div>

          {errors.mobile && <ErrorText text="Please fill this field." />}
        </div>

        {/* Email */}
        <div style={{ marginBottom: '30px' }}>
          <label style={labelStyle}>Email *</label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => handleInputChange('email', e.target.value)}
            style={{
              ...inputNormal,
              border: errors.email ? '2px solid #f97316' : '2px solid #D1D5DB'
            }}
          />
          {errors.email && <ErrorText text="Please fill this field." />}
        </div>

      </div>

      {/* ----------------- ADDRESS SECTION ----------------- */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        marginBottom: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB'
      }}>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '10px'
        }}>
          <MapPin size={20} color="#314259" />
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
            Your Address
          </h3>
          <AlertTriangle size={18} color="#f97316" />
        </div>

        <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
          You can provide your current address or permanent address.
        </p>

        {/* Flat */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Flat / Door No *</label>
          <input
            type="text"
            placeholder="For ex: 245, 3rd floor"
            value={formData.flat || ''}
            onChange={(e) => handleInputChange('flat', e.target.value)}
            style={{
              ...inputNormal,
              border: errors.flat ? '2px solid #f97316' : '2px solid #D1D5DB'
            }}
          />
          {errors.flat && <ErrorText text="Please fill this field." />}
        </div>

        {/* Premise */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Premise Name</label>
          <input
            type="text"
            placeholder="For ex: Vivekanand Colony"
            value={formData.premise || ''}
            onChange={(e) => handleInputChange('premise', e.target.value)}
            style={inputNormal}
          />
        </div>

        {/* Road */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Road / Street</label>
          <input
            type="text"
            placeholder="For ex: Shivaji Road"
            value={formData.road || ''}
            onChange={(e) => handleInputChange('road', e.target.value)}
            style={inputNormal}
          />
        </div>

        {/* Locality */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Area Locality *</label>
          <input
            type="text"
            placeholder="For ex: Jayanagar 5th Block 4th Main"
            value={formData.locality || ''}
            onChange={(e) => handleInputChange('locality', e.target.value)}
            style={{
              ...inputNormal,
              border: errors.locality ? '2px solid #f97316' : '2px solid #D1D5DB'
            }}
          />
          {errors.locality && <ErrorText text="Please fill this field." />}
        </div>

        {/* Pincode */}
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Pincode / Zipcode *</label>
          <input
            type="text"
            placeholder="For ex: 560041"
            value={formData.pincode || ''}
            onChange={(e) => handleInputChange('pincode', e.target.value)}
            style={{
              ...inputNormal,
              border: errors.pincode ? '2px solid #f97316' : '2px solid #D1D5DB'
            }}
          />
          {errors.pincode && <ErrorText text="Please fill this field." />}
        </div>

        {/* Country / State / City */}
        <div>
          <label style={labelStyle}>Country | State | City *</label>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '15px',
            marginBottom: '5px'
          }}>

            <select
              value={formData.country || 'INDIA'}
              onChange={(e) => handleInputChange('country', e.target.value)}
              style={inputNormal}
            >
              <option>INDIA</option>
            </select>

            <select
              value={formData.state || ''}
              onChange={(e) => handleInputChange('state', e.target.value)}
              style={inputNormal}
            >
              <option value="">Select State</option>
              <option>DELHI</option>
              <option>MAHARASHTRA</option>
              <option>KARNATAKA</option>
              <option>TELANGANA</option>
            </select>

            <input
              type="text"
              placeholder="City"
              value={formData.city || ''}
              onChange={(e) => handleInputChange('city', e.target.value)}
              style={{
                ...inputNormal,
                border: errors.city ? '2px solid #f97316' : '2px solid #D1D5DB'
              }}
            />
          </div>

          {errors.city && <ErrorText text="Please fill this field." />}
        </div>

      </div>

      {/* Submit / Next */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
        <button
          onClick={goToIncome}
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
    </>
  );
};

/* ---------------------- Styles ---------------------- */

const inputNormal = {
  width: '100%',
  padding: '12px',
  borderRadius: '8px',
  border: '2px solid #D1D5DB',
  fontSize: '14px',
  boxSizing: 'border-box'
};

const labelStyle = {
  fontSize: '14px',
  fontWeight: '500',
  color: '#314259',
  display: 'block',
  marginBottom: '10px'
};

const subLabel = {
  fontSize: '12px',
  color: '#94a3b8',
  display: 'block',
  marginBottom: '5px'
};

const ErrorText = ({ text }) => (
  <p style={{ fontSize: '12px', color: '#f97316', marginTop: '5px' }}>{text}</p>
);

export default PersonalInfo;




// import React from 'react';
// import { User, CreditCard, Info, AlertTriangle, MapPin } from 'lucide-react';

// const PersonalInfo = ({ formData, setFormData, errors, setErrors, goToIncome }) => {
//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//     if (errors[field]) {
//       setErrors(prev => ({ ...prev, [field]: '' }));
//     }
//   };

//   return (
//     <>
//       {/* ----------------- PERMANENT INFORMATION ----------------- */}
//       <div style={{
//         backgroundColor: 'white',
//         borderRadius: '12px',
//         padding: '30px',
//         marginBottom: '20px',
//         boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//         border: '1px solid #E5E7EB'
//       }}>

//         {/* Header */}
//         <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
//           <User size={20} color="#314259" />
//           <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
//             Permanent Information
//           </h3>
//           <AlertTriangle size={18} color="#f97316" />
//         </div>

//         <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
//           Please provide all info as per your government identity documents (PAN, Aadhaar etc.)
//         </p>

//         {/* Name */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Name *</label>

//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
//             <div>
//               <label style={subLabel}>First Name</label>
//               <input
//                 type="text"
//                 value={formData.firstName}
//                 onChange={(e) => handleInputChange('firstName', e.target.value)}
//                 style={inputNormal}
//               />
//             </div>

//             <div>
//               <label style={subLabel}>Middle Name</label>
//               <input
//                 type="text"
//                 value={formData.middleName}
//                 onChange={(e) => handleInputChange('middleName', e.target.value)}
//                 style={inputNormal}
//               />
//             </div>

//             <div>
//               <label style={subLabel}>Last Name</label>
//               <input
//                 type="text"
//                 value={formData.lastName}
//                 onChange={(e) => handleInputChange('lastName', e.target.value)}
//                 style={{
//                   ...inputNormal,
//                   border: errors.lastName ? '2px solid #f97316' : '2px solid #D1D5DB'
//                 }}
//               />
//               {errors.lastName && <ErrorText text="Please fill this field." />}
//             </div>
//           </div>

//           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
//             <Info size={14} color="#94a3b8" />
//             <span style={{ fontSize: '12px', color: '#64748B' }}>
//               Name should be as per PAN
//             </span>
//           </div>
//         </div>

//         {/* DOB */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Date of Birth *</label>
//           <input
//             type="text"
//             placeholder="DD/MM/YYYY"
//             value={formData.dateOfBirth}
//             onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
//             style={{
//               ...inputNormal,
//               border: errors.dateOfBirth ? '2px solid #f97316' : '2px solid #D1D5DB',
//             }}
//           />

//           {errors.dateOfBirth && (
//             <ErrorText text="Please enter your date of birth as per your PAN in the format: 25/10/1984" />
//           )}
//         </div>

//         {/* Father's Name */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Father's Name *</label>
//           <input
//             type="text"
//             value={formData.fatherName}
//             onChange={(e) => handleInputChange('fatherName', e.target.value)}
//             style={inputNormal}
//           />
//         </div>
//       </div>

//       {/* ----------------- IDENTIFICATION & CONTACT ----------------- */}
//       <div style={{
//         backgroundColor: 'white',
//         borderRadius: '12px',
//         padding: '30px',
//         marginBottom: '20px',
//         boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//         border: '1px solid #E5E7EB'
//       }}>

//         {/* Header */}
//         <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
//           <CreditCard size={20} color="#314259" />
//           <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
//             Identification & Contact details
//           </h3>
//           <AlertTriangle size={18} color="#f97316" />
//         </div>

//         <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
//           To e-file your returns, please provide your Aadhaar, PAN and contact details.
//         </p>

//         {/* Aadhaar */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Aadhaar Details *</label>
//           <input
//             type="text"
//             placeholder="Enter 12 digit number"
//             value={formData.aadhaar}
//             onChange={(e) => handleInputChange('aadhaar', e.target.value)}
//             style={inputNormal}
//           />
//         </div>

//         {/* PAN */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>PAN *</label>
//           <input
//             type="text"
//             placeholder="Enter 10 digit PAN"
//             value={formData.pan}
//             onChange={(e) => handleInputChange('pan', e.target.value)}
//             style={{
//               ...inputNormal,
//               border: errors.pan ? '2px solid #f97316' : '2px solid #D1D5DB'
//             }}
//           />
//           {errors.pan && <ErrorText text="Please fill this field." />}
//         </div>

//         {/* Mobile */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Mobile No *</label>

//           <div style={{ display: 'flex', gap: '10px' }}>
//             <select style={{ ...inputNormal, flex: '0 0 90px' }}>
//               <option>+91</option>
//             </select>

//             <input
//               type="text"
//               placeholder="XXXXXXXXXX"
//               value={formData.mobile}
//               onChange={(e) => handleInputChange('mobile', e.target.value)}
//               style={{
//                 ...inputNormal,
//                 border: errors.mobile ? '2px solid #f97316' : '2px solid #D1D5DB',
//                 flex: 1
//               }}
//             />
//           </div>

//           {errors.mobile && <ErrorText text="Please fill this field." />}
//         </div>

//         {/* Email */}
//         <div style={{ marginBottom: '30px' }}>
//           <label style={labelStyle}>Email *</label>
//           <input
//             type="email"
//             value={formData.email}
//             onChange={(e) => handleInputChange('email', e.target.value)}
//             style={{
//               ...inputNormal,
//               border: errors.email ? '2px solid #f97316' : '2px solid #D1D5DB'
//             }}
//           />
//           {errors.email && <ErrorText text="Please fill this field." />}
//         </div>

//       </div>

//       {/* ----------------- ADDRESS SECTION (NEW) ----------------- */}
//       <div style={{
//         backgroundColor: 'white',
//         borderRadius: '12px',
//         padding: '30px',
//         marginBottom: '20px',
//         boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//         border: '1px solid #E5E7EB'
//       }}>

//         {/* Header */}
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: '10px',
//           marginBottom: '10px'
//         }}>
//           <MapPin size={20} color="#314259" />
//           <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
//             Your Address
//           </h3>
//           <AlertTriangle size={18} color="#f97316" />
//         </div>

//         <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
//           You can provide your current address or permanent address.
//         </p>

//         {/* Flat */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Flat / Door No *</label>
//           <input
//             type="text"
//             placeholder="For ex: 245, 3rd floor"
//             value={formData.flat}
//             onChange={(e) => handleInputChange('flat', e.target.value)}
//             style={{
//               ...inputNormal,
//               border: errors.flat ? '2px solid #f97316' : '2px solid #D1D5DB'
//             }}
//           />
//           {errors.flat && <ErrorText text="Please fill this field." />}
//         </div>

//         {/* Premise */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Premise Name</label>
//           <input
//             type="text"
//             placeholder="For ex: Vivekanand Colony"
//             value={formData.premise}
//             onChange={(e) => handleInputChange('premise', e.target.value)}
//             style={inputNormal}
//           />
//         </div>

//         {/* Road */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Road / Street</label>
//           <input
//             type="text"
//             placeholder="For ex: Shivaji Road"
//             value={formData.road}
//             onChange={(e) => handleInputChange('road', e.target.value)}
//             style={inputNormal}
//           />
//         </div>

//         {/* Locality */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Area Locality *</label>
//           <input
//             type="text"
//             placeholder="For ex: Jayanagar 5th Block 4th Main"
//             value={formData.locality}
//             onChange={(e) => handleInputChange('locality', e.target.value)}
//             style={{
//               ...inputNormal,
//               border: errors.locality ? '2px solid #f97316' : '2px solid #D1D5DB'
//             }}
//           />
//           {errors.locality && <ErrorText text="Please fill this field." />}
//         </div>

//         {/* Pincode */}
//         <div style={{ marginBottom: '25px' }}>
//           <label style={labelStyle}>Pincode / Zipcode *</label>
//           <input
//             type="text"
//             placeholder="For ex: 560041"
//             value={formData.pincode}
//             onChange={(e) => handleInputChange('pincode', e.target.value)}
//             style={{
//               ...inputNormal,
//               border: errors.pincode ? '2px solid #f97316' : '2px solid #D1D5DB'
//             }}
//           />
//           {errors.pincode && <ErrorText text="Please fill this field." />}
//         </div>

//         {/* Country / State / City */}
//         <div>
//           <label style={labelStyle}>Country | State | City *</label>

//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: '1fr 1fr 1fr',
//             gap: '15px',
//             marginBottom: '5px'
//           }}>

//             <select
//               value={formData.country}
//               onChange={(e) => handleInputChange('country', e.target.value)}
//               style={inputNormal}
//             >
//               <option>INDIA</option>
//             </select>

//             <select
//               value={formData.state}
//               onChange={(e) => handleInputChange('state', e.target.value)}
//               style={inputNormal}
//             >
//               <option>DELHI</option>
//               <option>MAHARASHTRA</option>
//               <option>KARNATAKA</option>
//             </select>

//             <input
//               type="text"
//               placeholder="City"
//               value={formData.city}
//               onChange={(e) => handleInputChange('city', e.target.value)}
//               style={{
//                 ...inputNormal,
//                 border: errors.city ? '2px solid #f97316' : '2px solid #D1D5DB'
//               }}
//             />
//           </div>

//           {errors.city && <ErrorText text="Please fill this field." />}
//         </div>

//       </div>

//       {/* Submit / Next */}
//       <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
//         <button
//           onClick={goToIncome}
//           style={{
//             padding: '12px 32px',
//             border: 'none',
//             backgroundColor: '#4A90E2',
//             color: 'white',
//             borderRadius: '8px',
//             cursor: 'pointer',
//             fontSize: '15px',
//             fontWeight: '600',
//             fontFamily: 'Inter, sans-serif',
//             transition: 'all 0.3s ease'
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.backgroundColor = '#3B82F6';
//             e.currentTarget.style.transform = 'translateY(-2px)';
//             e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.backgroundColor = '#4A90E2';
//             e.currentTarget.style.transform = 'translateY(0)';
//             e.currentTarget.style.boxShadow = 'none';
//           }}
//         >
//           Proceed
//         </button>
//       </div>


//     </>
//   );
// };

// /* ---------------------- Styles ---------------------- */

// const inputNormal = {
//   width: '100%',
//   padding: '12px',
//   borderRadius: '8px',
//   border: '2px solid #D1D5DB',
//   fontSize: '14px',
//   boxSizing: 'border-box'
// };

// const labelStyle = {
//   fontSize: '14px',
//   fontWeight: '500',
//   color: '#314259',
//   display: 'block',
//   marginBottom: '10px'
// };

// const subLabel = {
//   fontSize: '12px',
//   color: '#94a3b8',
//   display: 'block',
//   marginBottom: '5px'
// };

// const nextButtonStyle = {
//   padding: '12px 32px',
//   backgroundColor: '#4A90E2',
//   color: 'white',
//   border: 'none',
//   borderRadius: '8px',
//   fontSize: '15px',
//   fontWeight: '600',
//   cursor: 'pointer'
// };

// const ErrorText = ({ text }) => (
//   <p style={{ fontSize: '12px', color: '#f97316', marginTop: '5px' }}>{text}</p>
// );

// export default PersonalInfo;






