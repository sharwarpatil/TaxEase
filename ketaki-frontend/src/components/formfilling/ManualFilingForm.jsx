import React, { useState } from 'react';
import { FileEdit } from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';
import CenteredContentWrapper from '../layout/CenteredContentWrapper';
import FormHeader from '../layout/FormHeader';
import FormCard from '../layout/FormCard';
import PersonalInfo from './PersonalInfo';
import IncomeSources from './IncomeSources';
import TaxSaving from './TaxSaving';
import TaxSummary from './TaxSummary';

const ManualFilingForm = ({ onBack, onUploadForm16, formData, setFormData }) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [errors, setErrors] = useState({});

  // ❌ REMOVED THIS - DO NOT override formData with local state!
  // const [formData, setFormData] = useState({ ... });

  const goToIncome = () => {
    setActiveTab("income");
  };

  const goToSaving = () => setActiveTab("saving");
  const goToPersonal = () => setActiveTab("personal");
  const goToSummary = () => setActiveTab("summary");

  return (
    <PageWrapper>
      <CenteredContentWrapper maxWidth="700px">
        
        <FormHeader 
          title="Tax Filing"
          subtitle="Enter your details step by step to calculate your tax liability"
          onBack={onBack}
          icon={FileEdit}
        />

        <FormCard>
          {/* Navigation Tabs */}
          <div style={{ 
            display: 'flex', 
            gap: '10px', 
            marginBottom: '30px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {['personal', 'income', 'saving', 'summary'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '25px',
                  backgroundColor: activeTab === tab ? '#1e3a5f' : '#F3F4F6',
                  color: activeTab === tab ? 'white' : '#64748B',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'Inter, sans-serif'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab) {
                    e.currentTarget.style.backgroundColor = '#E5E7EB';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab) {
                    e.currentTarget.style.backgroundColor = '#F3F4F6';
                  }
                }}
              >
                {tab === 'personal' && 'Personal Info'}
                {tab === 'income' && 'Income Sources'}
                {tab === 'saving' && 'Tax Saving'}
                {tab === 'summary' && 'Tax Summary'}
              </button>
            ))}
          </div>

          <div style={{ minHeight: '300px' }}>
            {activeTab === 'personal' && (
              <PersonalInfo 
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                setErrors={setErrors}
                goToIncome={goToIncome}   
              />
            )}

            {activeTab === 'income' && (
              <IncomeSources 
                onUploadForm16={onUploadForm16}
                goToSaving={goToSaving}
                goBack={goToPersonal}
              />
            )}

            {activeTab === 'saving' && (
              <TaxSaving 
                goBack={goToIncome}
                goToSummary={goToSummary}
              />
            )}

            {activeTab === 'summary' && <TaxSummary />}
          </div>

        </FormCard>

      </CenteredContentWrapper>
    </PageWrapper>
  );
};

export default ManualFilingForm;





// V2
// import React, { useState } from 'react';
// import { ArrowLeft } from 'lucide-react';
// // import SupportSidebar from './SupportSidebar';
// import PersonalInfo from './PersonalInfo';
// import IncomeSources from './IncomeSources';
// import TaxSaving from './TaxSaving';
// import TaxSummary from './TaxSummary';

// const ManualFilingForm = ({ onBack, onUploadForm16 }) => {
//   const [activeTab, setActiveTab] = useState('personal');
//   const [formData, setFormData] = useState({
//     firstName: '',
//     middleName: '',
//     lastName: '',
//     dateOfBirth: '',
//     fatherName: '',
//     aadhaar: '',
//     pan: '',
//     mobile: '',
//     email: ''
//   });
//   const [errors, setErrors] = useState({});

//   return (
//     <div style={{ 
//       maxWidth: '1200px', 
//       margin: '0 auto', 
//       padding: '40px 20px', 
//       minHeight: '60vh',
//       fontFamily: 'Inter, sans-serif' 
//     }}>
//       <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
//         <div style={{ flex: '1', minWidth: '300px' }}>
//           {/* Header */}
//           <div style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
//             <button 
//               onClick={onBack}
//               style={{ 
//                 background: 'none', 
//                 border: 'none', 
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 padding: '8px',
//                 borderRadius: '50%',
//                 transition: 'background-color 0.2s ease'
//               }}
//               onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
//               onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//             >
//               <ArrowLeft size={24} color="#314259" />
//             </button>
//             <span style={{ fontSize: '24px', fontWeight: '600', color: '#314259' }}>
//               Manual Tax Filing Form
//             </span>
//           </div>

//           {/* Navigation Tabs */}
//           <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
//             {['personal', 'income', 'saving', 'summary'].map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 style={{
//                   padding: '12px 24px',
//                   border: 'none',
//                   borderRadius: '25px',
//                   backgroundColor: activeTab === tab ? '#1e3a5f' : 'white',
//                   color: activeTab === tab ? 'white' : '#64748B',
//                   fontSize: '14px',
//                   fontWeight: '500',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//               >
//                 {tab === 'personal' && 'Personal Info'}
//                 {tab === 'income' && 'Income Sources'}
//                 {tab === 'saving' && 'Tax Saving'}
//                 {tab === 'summary' && 'Tax Summary'}
//               </button>
//             ))}
//           </div>

//           {/* Tab Content */}
//           {activeTab === 'personal' && (
//             <PersonalInfo 
//               formData={formData}
//               setFormData={setFormData}
//               errors={errors}
//               setErrors={setErrors}
//             />
//           )}

//           {activeTab === 'income' && (
//             <IncomeSources onUploadForm16={onUploadForm16} />
//           )}

//           {activeTab === 'saving' && <TaxSaving />}

//           {activeTab === 'summary' && <TaxSummary />}
          
//         </div>

//         {/* <SupportSidebar /> */}
//       </div>
//     </div>
//   );
// };

// export default ManualFilingForm;

// V1
// ==========================================
// FILE: src/components/ManualFilingForm.jsx
// ==========================================
// import React from 'react';

// v1
// const ManualFilingForm = ({ onBack }) => {
//   return (
//     <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', minHeight: '60vh' }}>
//       <div style={{ marginBottom: '30px' }}>
//         <button 
//           onClick={onBack}
//           style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
//         >
//           ←
//         </button>
//         <span style={{ fontSize: '24px', fontWeight: '600', marginLeft: '15px', color: '#314259' }}>
//           Manual Tax Filing Form
//         </span>
//       </div>

//       <div style={{
//         backgroundColor: 'white',
//         borderRadius: '12px',
//         padding: '40px',
//         boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//         textAlign: 'center',
//         minHeight: '400px',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center'
//       }}>
//         <div>
//           <div style={{ fontSize: '64px', marginBottom: '20px' }}>📝</div>
//           <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#314259', marginBottom: '10px' }}>
//             Manual Form Coming Soon
//           </h3>
//           <p style={{ fontSize: '14px', color: '#64748B' }}>
//             We'll work on this section later
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ManualFilingForm;

// v2
// import React, { useState } from 'react';
// import { ArrowLeft, User, CreditCard, Info, AlertTriangle, DollarSign, Percent, TrendingUp } from 'lucide-react';
// import SupportSidebar from './SupportSidebar';

// const ManualFilingForm = ({ onBack, onUploadForm16 }) => {
//   const [activeTab, setActiveTab] = useState('personal');
//   const [formData, setFormData] = useState({
//     firstName: '',
//     middleName: '',
//     lastName: '',
//     dateOfBirth: '',
//     fatherName: '',
//     aadhaar: '',
//     pan: '',
//     mobile: '',
//     email: ''
//   });

//   const [errors, setErrors] = useState({});

//   const handleInputChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//     if (errors[field]) {
//       setErrors(prev => ({ ...prev, [field]: '' }));
//     }
//   };

//   return (
//     <div style={{ 
//       maxWidth: '1200px', 
//       margin: '0 auto', 
//       padding: '40px 20px', 
//       minHeight: '60vh',
//       fontFamily: 'Inter, sans-serif' 
//     }}>
//       <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
//         <div style={{ flex: '1', minWidth: '300px' }}>
//           <div style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
//             <button 
//               onClick={onBack}
//               style={{ 
//                 background: 'none', 
//                 border: 'none', 
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 padding: '8px',
//                 borderRadius: '50%',
//                 transition: 'background-color 0.2s ease'
//               }}
//               onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
//               onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//             >
//               <ArrowLeft size={24} color="#314259" />
//             </button>
//             <span style={{ fontSize: '24px', fontWeight: '600', color: '#314259' }}>
//               Manual Tax Filing Form
//             </span>
//           </div>

//           {/* Navigation Tabs */}
//           <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
//             <button
//               onClick={() => setActiveTab('personal')}
//               style={{
//                 padding: '12px 32px',
//                 border: 'none',
//                 borderRadius: '25px',
//                 backgroundColor: activeTab === 'personal' ? '#1e3a5f' : 'white',
//                 color: activeTab === 'personal' ? 'white' : '#64748B',
//                 fontSize: '14px',
//                 fontWeight: '500',
//                 cursor: 'pointer'
//               }}
//             >
//               Personal Info
//             </button>
//             <button
//               onClick={() => setActiveTab('income')}
//               style={{
//                 padding: '12px 32px',
//                 border: 'none',
//                 borderRadius: '25px',
//                 backgroundColor: activeTab === 'income' ? '#1e3a5f' : 'white',
//                 color: activeTab === 'income' ? 'white' : '#64748B',
//                 fontSize: '14px',
//                 fontWeight: '500',
//                 cursor: 'pointer'
//               }}
//             >
//               Income Sources
//             </button>
//             <button
//               onClick={() => setActiveTab('saving')}
//               style={{
//                 padding: '12px 32px',
//                 border: 'none',
//                 borderRadius: '25px',
//                 backgroundColor: activeTab === 'saving' ? '#1e3a5f' : 'white',
//                 color: activeTab === 'saving' ? 'white' : '#64748B',
//                 fontSize: '14px',
//                 fontWeight: '500',
//                 cursor: 'pointer'
//               }}
//             >
//               Tax Saving
//             </button>
//             <button
//               onClick={() => setActiveTab('summary')}
//               style={{
//                 padding: '12px 32px',
//                 border: 'none',
//                 borderRadius: '25px',
//                 backgroundColor: activeTab === 'summary' ? '#1e3a5f' : 'white',
//                 color: activeTab === 'summary' ? 'white' : '#64748B',
//                 fontSize: '14px',
//                 fontWeight: '500',
//                 cursor: 'pointer'
//               }}
//             >
//               Tax Summary
//             </button>
//           </div>

//           {activeTab === 'personal' && (
//             <>
//               <div style={{
//                 backgroundColor: 'white',
//                 borderRadius: '12px',
//                 padding: '30px',
//                 marginBottom: '20px',
//                 boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                 border: '1px solid #E5E7EB'
//               }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
//                   <User size={20} color="#314259" />
//                   <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
//                     Permanent Information
//                   </h3>
//                   <AlertTriangle size={18} color="#f97316" />
//                 </div>
//                 <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
//                   Please provide all info as per your government identity documents(PAN, Aadhaar etc.)
//                 </p>

//                 <div style={{ marginBottom: '25px' }}>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     Name *
//                   </label>
//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
//                     <div>
//                       <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '5px' }}>First Name</label>
//                       <input
//                         type="text"
//                         value={formData.firstName}
//                         onChange={(e) => handleInputChange('firstName', e.target.value)}
//                         style={{
//                           width: '100%',
//                           padding: '12px',
//                           border: '2px solid #D1D5DB',
//                           borderRadius: '8px',
//                           fontSize: '14px',
//                           boxSizing: 'border-box'
//                         }}
//                       />
//                     </div>
//                     <div>
//                       <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '5px' }}>Middle Name</label>
//                       <input
//                         type="text"
//                         value={formData.middleName}
//                         onChange={(e) => handleInputChange('middleName', e.target.value)}
//                         style={{
//                           width: '100%',
//                           padding: '12px',
//                           border: '2px solid #D1D5DB',
//                           borderRadius: '8px',
//                           fontSize: '14px',
//                           boxSizing: 'border-box'
//                         }}
//                       />
//                     </div>
//                     <div>
//                       <label style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginBottom: '5px' }}>Last Name</label>
//                       <input
//                         type="text"
//                         value={formData.lastName}
//                         onChange={(e) => handleInputChange('lastName', e.target.value)}
//                         style={{
//                           width: '100%',
//                           padding: '12px',
//                           border: errors.lastName ? '2px solid #f97316' : '2px solid #D1D5DB',
//                           borderRadius: '8px',
//                           fontSize: '14px',
//                           boxSizing: 'border-box'
//                         }}
//                       />
//                       {errors.lastName && (
//                         <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
//                           <AlertTriangle size={14} color="#f97316" />
//                           <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
//                     <Info size={14} color="#94a3b8" />
//                     <span style={{ fontSize: '12px', color: '#64748B' }}>
//                       Name should be as per the PAN; 5th character of PAN no. is the first letter of the last name
//                     </span>
//                   </div>
//                 </div>

//                 <div style={{ marginBottom: '25px' }}>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     Date of Birth *
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="DD/MM/YYYY"
//                     value={formData.dateOfBirth}
//                     onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
//                     style={{
//                       width: '100%',
//                       padding: '12px',
//                       border: errors.dateOfBirth ? '2px solid #f97316' : '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       boxSizing: 'border-box'
//                     }}
//                   />
//                   {errors.dateOfBirth && (
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
//                       <AlertTriangle size={14} color="#f97316" />
//                       <span style={{ fontSize: '12px', color: '#f97316' }}>
//                         Please enter your date of birth as per your PAN in the format: 25/10/1984
//                       </span>
//                     </div>
//                   )}
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
//                     <Info size={14} color="#94a3b8" />
//                     <span style={{ fontSize: '12px', color: '#64748B' }}>
//                       Specify date in a format like DD/MM/YYYY
//                     </span>
//                   </div>
//                 </div>

//                 <div>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     Father's Name *
//                   </label>
//                   <input
//                     type="text"
//                     value={formData.fatherName}
//                     onChange={(e) => handleInputChange('fatherName', e.target.value)}
//                     style={{
//                       width: '100%',
//                       padding: '12px',
//                       border: '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       boxSizing: 'border-box'
//                     }}
//                   />
//                 </div>
//               </div>

//               <div style={{
//                 backgroundColor: 'white',
//                 borderRadius: '12px',
//                 padding: '30px',
//                 marginBottom: '20px',
//                 boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                 border: '1px solid #E5E7EB'
//               }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
//                   <CreditCard size={20} color="#314259" />
//                   <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#314259', margin: 0 }}>
//                     Identification & Contact details
//                   </h3>
//                   <AlertTriangle size={18} color="#f97316" />
//                 </div>
//                 <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '25px' }}>
//                   To e-file your returns, please provide your Aadhaar, PAN and contact details.
//                 </p>

//                 <div style={{ marginBottom: '25px' }}>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     Aadhaar Details *
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="Enter 12 digit number"
//                     value={formData.aadhaar}
//                     onChange={(e) => handleInputChange('aadhaar', e.target.value)}
//                     style={{
//                       width: '100%',
//                       padding: '12px',
//                       border: '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       boxSizing: 'border-box'
//                     }}
//                   />
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
//                     <Info size={14} color="#94a3b8" />
//                     <span style={{ fontSize: '12px', color: '#64748B' }}>
//                       Dont remember your Aadhaar number? <a href="#" style={{ color: '#4A90E2', textDecoration: 'none' }}>Search it here</a>
//                     </span>
//                   </div>
//                 </div>

//                 <div style={{ marginBottom: '25px' }}>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     PAN *
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="Enter 10 digit PAN"
//                     value={formData.pan}
//                     onChange={(e) => handleInputChange('pan', e.target.value)}
//                     style={{
//                       width: '100%',
//                       padding: '12px',
//                       border: errors.pan ? '2px solid #f97316' : '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       boxSizing: 'border-box'
//                     }}
//                   />
//                   {errors.pan && (
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
//                       <AlertTriangle size={14} color="#f97316" />
//                       <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
//                     </div>
//                   )}
//                 </div>

//                 <div style={{ marginBottom: '25px' }}>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     Mobile No *
//                   </label>
//                   <div style={{ display: 'flex', gap: '10px' }}>
//                     <select style={{
//                       padding: '12px',
//                       border: '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       backgroundColor: 'white'
//                     }}>
//                       <option>+91</option>
//                     </select>
//                     <input
//                       type="text"
//                       placeholder="XXXXXXXXX"
//                       value={formData.mobile}
//                       onChange={(e) => handleInputChange('mobile', e.target.value)}
//                       style={{
//                         flex: 1,
//                         padding: '12px',
//                         border: errors.mobile ? '2px solid #f97316' : '2px solid #D1D5DB',
//                         borderRadius: '8px',
//                         fontSize: '14px',
//                         boxSizing: 'border-box'
//                       }}
//                     />
//                   </div>
//                   {errors.mobile && (
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
//                       <AlertTriangle size={14} color="#f97316" />
//                       <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
//                     </div>
//                   )}
//                 </div>

//                 <div style={{ marginBottom: '20px' }}>
//                   <label style={{ fontSize: '14px', fontWeight: '500', color: '#314259', display: 'block', marginBottom: '10px' }}>
//                     Email *
//                   </label>
//                   <input
//                     type="email"
//                     value={formData.email}
//                     onChange={(e) => handleInputChange('email', e.target.value)}
//                     style={{
//                       width: '100%',
//                       padding: '12px',
//                       border: errors.email ? '2px solid #f97316' : '2px solid #D1D5DB',
//                       borderRadius: '8px',
//                       fontSize: '14px',
//                       boxSizing: 'border-box'
//                     }}
//                   />
//                   {errors.email && (
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
//                       <AlertTriangle size={14} color="#f97316" />
//                       <span style={{ fontSize: '12px', color: '#f97316' }}>Please fill this field.</span>
//                     </div>
//                   )}
//                 </div>

//                 <button style={{
//                   backgroundColor: 'transparent',
//                   border: 'none',
//                   color: '#94a3b8',
//                   fontSize: '14px',
//                   cursor: 'pointer',
//                   padding: '10px 0'
//                 }}>
//                   Add Additional Information (Optional) ˅
//                 </button>
//               </div>

//               <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                 <button style={{
//                   padding: '12px 32px',
//                   backgroundColor: '#4A90E2',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '8px',
//                   fontSize: '15px',
//                   fontWeight: '600',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.backgroundColor = '#3B82F6';
//                   e.currentTarget.style.transform = 'translateY(-2px)';
//                   e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.backgroundColor = '#4A90E2';
//                   e.currentTarget.style.transform = 'translateY(0)';
//                   e.currentTarget.style.boxShadow = 'none';
//                 }}
//                 >
//                   Go to next
//                 </button>
//               </div>
//             </>
//           )}

//           {activeTab === 'income' && (
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//               <div style={{
//                 backgroundColor: 'white',
//                 borderRadius: '12px',
//                 padding: '30px',
//                 boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                 border: '1px solid #E5E7EB',
//                 display: 'flex',
//                 alignItems: 'start',
//                 justifyContent: 'space-between'
//               }}>
//                 <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
//                   <div style={{
//                     width: '48px',
//                     height: '48px',
//                     backgroundColor: '#DBEAFE',
//                     borderRadius: '12px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     flexShrink: 0
//                   }}>
//                     <DollarSign size={24} color="#3B82F6" />
//                   </div>
//                   <div style={{ flex: 1 }}>
//                     <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#314259', marginBottom: '8px' }}>
//                       Salary Income
//                     </h3>
//                     <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
//                       Add details manually or Upload Form 16 to auto-fill your salary details. You can add salary income from multiple jobs as well.
//                     </p>
//                   </div>
//                 </div>
//                 <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
//                   <button 
//                     onClick={onUploadForm16}
//                     style={{
//                     padding: '10px 10px',
//                     border: '2px solid #4A90E2',
//                     backgroundColor: 'white',
//                     color: '#4A90E2',
//                     borderRadius: '8px',
//                     cursor: 'pointer',
//                     fontSize: '14px',
//                     fontWeight: '600',
//                     transition: 'all 0.3s ease',
//                     whiteSpace: 'nowrap'
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.backgroundColor = '#4A90E2';
//                     e.currentTarget.style.color = 'white';
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.backgroundColor = 'white';
//                     e.currentTarget.style.color = '#4A90E2';
//                   }}
//                   >
//                     Upload Form 16
//                   </button>
//                 </div>
//               </div>

//               <div style={{
//                 backgroundColor: 'white',
//                 borderRadius: '12px',
//                 padding: '30px',
//                 boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                 border: '1px solid #E5E7EB',
//                 display: 'flex',
//                 alignItems: 'start',
//                 justifyContent: 'space-between'
//               }}>
//                 <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
//                   <div style={{
//                     width: '48px',
//                     height: '48px',
//                     backgroundColor: '#DBEAFE',
//                     borderRadius: '12px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     flexShrink: 0
//                   }}>
//                     <Percent size={24} color="#3B82F6" />
//                   </div>
//                   <div style={{ flex: 1 }}>
//                     <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#314259', marginBottom: '8px' }}>
//                       Interest Income
//                     </h3>
//                     <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
//                       Interest earned from Savings Bank, FDs, Post Office Deposits, P2P, Bonds etc.
//                     </p>
//                   </div>
//                 </div>
//                 <button style={{
//                   padding: '10px 10px',
//                   border: '2px solid #4A90E2',
//                   backgroundColor: 'white',
//                   color: '#4A90E2',
//                   borderRadius: '8px',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                   fontWeight: '600',
//                   transition: 'all 0.3s ease',
//                   whiteSpace: 'nowrap'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.backgroundColor = '#4A90E2';
//                   e.currentTarget.style.color = 'white';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.backgroundColor = 'white';
//                   e.currentTarget.style.color = '#4A90E2';
//                 }}
//                 >
//                   Add Details
//                 </button>
//               </div>

//               <div style={{
//                 backgroundColor: 'white',
//                 borderRadius: '12px',
//                 padding: '30px',
//                 boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                 border: '1px solid #E5E7EB',
//                 display: 'flex',
//                 alignItems: 'start',
//                 justifyContent: 'space-between'
//               }}>
//                 <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
//                   <div style={{
//                     width: '48px',
//                     height: '48px',
//                     backgroundColor: '#D1FAE5',
//                     borderRadius: '12px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     flexShrink: 0
//                   }}>
//                     <TrendingUp size={24} color="#10B981" />
//                   </div>
//                   <div style={{ flex: 1 }}>
//                     <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#314259', marginBottom: '8px' }}>
//                       Gains from Stocks, Mutual Funds, FnO & Others
//                     </h3>
//                     <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
//                       Easy auto-processing of your Gains from selling of Stocks, Mutual Funds, US Stocks, Land, Bonds, RSUs, Jewellery and more.
//                     </p>
//                   </div>
//                 </div>
//                 <button style={{
//                   padding: '10px 10px',
//                   border: '2px solid #4A90E2',
//                   backgroundColor: 'white',
//                   color: '#4A90E2',
//                   borderRadius: '8px',
//                   cursor: 'pointer',
//                   fontSize: '14px',
//                   fontWeight: '600',
//                   transition: 'all 0.3s ease',
//                   whiteSpace: 'nowrap'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.backgroundColor = '#4A90E2';
//                   e.currentTarget.style.color = 'white';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.backgroundColor = 'white';
//                   e.currentTarget.style.color = '#4A90E2';
//                 }}
//                 >
//                   Add Details
//                 </button>
//               </div>
//               {activeTab === 'income' && (
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//                   {/* ... all the income cards ... */}
                  
//                   {/* Add this at the end */}
//                   <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
//                     <button style={{
//                       padding: '12px 32px',
//                       backgroundColor: '#4A90E2',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '8px',
//                       fontSize: '15px',
//                       fontWeight: '600',
//                       cursor: 'pointer',
//                       transition: 'all 0.3s ease'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.backgroundColor = '#3B82F6';
//                       e.currentTarget.style.transform = 'translateY(-2px)';
//                       e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.backgroundColor = '#4A90E2';
//                       e.currentTarget.style.transform = 'translateY(0)';
//                       e.currentTarget.style.boxShadow = 'none';
//                     }}
//                     >
//                       Go to next
//                     </button>
//                   </div>
//                 </div>
//               )}

//               {activeTab === 'saving' && (
//                 <>
//                   <div style={{
//                     backgroundColor: 'white',
//                     borderRadius: '12px',
//                     padding: '60px',
//                     textAlign: 'center',
//                     boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                     border: '1px solid #E5E7EB',
//                     marginBottom: '20px'
//                   }}>
//                     <h3 style={{ fontSize: '18px', color: '#314259', marginBottom: '10px' }}>
//                       Tax Saving
//                     </h3>
//                     <p style={{ fontSize: '14px', color: '#64748B' }}>
//                       Coming soon...
//                     </p>
//                   </div>
                  
//                   <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                     <button style={{
//                       padding: '12px 32px',
//                       backgroundColor: '#4A90E2',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '8px',
//                       fontSize: '15px',
//                       fontWeight: '600',
//                       cursor: 'pointer',
//                       transition: 'all 0.3s ease'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.backgroundColor = '#3B82F6';
//                       e.currentTarget.style.transform = 'translateY(-2px)';
//                       e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.backgroundColor = '#4A90E2';
//                       e.currentTarget.style.transform = 'translateY(0)';
//                       e.currentTarget.style.boxShadow = 'none';
//                     }}
//                     >
//                       Go to next
//                     </button>
//                   </div>
//                 </>
//               )}

//               {activeTab === 'summary' && (
//                 <>
//                   <div style={{
//                     backgroundColor: 'white',
//                     borderRadius: '12px',
//                     padding: '60px',
//                     textAlign: 'center',
//                     boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//                     border: '1px solid #E5E7EB',
//                     marginBottom: '20px'
//                   }}>
//                     <h3 style={{ fontSize: '18px', color: '#314259', marginBottom: '10px' }}>
//                       Tax Summary
//                     </h3>
//                     <p style={{ fontSize: '14px', color: '#64748B' }}>
//                       Coming soon...
//                     </p>
//                   </div>
                  
//                   <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                     <button style={{
//                       padding: '12px 32px',
//                       backgroundColor: '#4A90E2',
//                       color: 'white',
//                       border: 'none',
//                       borderRadius: '8px',
//                       fontSize: '15px',
//                       fontWeight: '600',
//                       cursor: 'pointer',
//                       transition: 'all 0.3s ease'
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.backgroundColor = '#3B82F6';
//                       e.currentTarget.style.transform = 'translateY(-2px)';
//                       e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.backgroundColor = '#4A90E2';
//                       e.currentTarget.style.transform = 'translateY(0)';
//                       e.currentTarget.style.boxShadow = 'none';
//                     }}
//                     >
//                       Submit
//                     </button>
//                   </div>
//                 </>
//               )}
//             </div>
//           )}

//           {(activeTab === 'saving' || activeTab === 'summary') && (
//             <div style={{
//               backgroundColor: 'white',
//               borderRadius: '12px',
//               padding: '60px',
//               textAlign: 'center',
//               boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
//               border: '1px solid #E5E7EB'
//             }}>
//               <h3 style={{ fontSize: '18px', color: '#314259', marginBottom: '10px' }}>
//                 {activeTab === 'saving' && 'Tax Saving'}
//                 {activeTab === 'summary' && 'Tax Summary'}
//               </h3>
//               <p style={{ fontSize: '14px', color: '#64748B' }}>
//                 Coming soon...
//               </p>
//             </div>
//           )}
//         </div>

//         <SupportSidebar />
//       </div>
//     </div>
//   );
// };

// export default ManualFilingForm;