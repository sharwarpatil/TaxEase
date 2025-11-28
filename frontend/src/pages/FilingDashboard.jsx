// FilingDashboard.jsx

import React, { useState } from 'react';
import NavbarAuth from '../components/formfilling/NavbarAuth';
import Footer from '../components/landingpage/Footer';
import PanLinkingForm from '../components/formfilling/PanLinkingForm';
import UploadForm16 from '../components/formfilling/UploadForm16';
import ManualFilingForm from '../components/formfilling/ManualFilingForm';

const FilingDashboard = () => {
  const [currentView, setCurrentView] = useState('panForm');

  // Initialize formData with ALL required fields
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: '',
    fatherName: '',
    aadhaar: '',
    pan: '',
    mobile: '',
    email: '',
    flat: '',
    premise: '',
    road: '',
    locality: '',
    pincode: '',
    city: '',
    state: '',
    country: 'INDIA'  // Default value
  });

  // Debug: Log formData whenever it changes
  React.useEffect(() => {
    console.log('🔍 FilingDashboard formData updated:', formData);
  }, [formData]);

  return (
    <div style={{ 
      backgroundColor: '#ffffffff', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column' 
    }}>
      <NavbarAuth />
      
      {currentView === 'panForm' && (
        <PanLinkingForm 
          setFormData={setFormData}
          onSkip={() => setCurrentView('uploadForm')}
          onUploadForm16={() => setCurrentView('uploadForm')}
          onProceed={() => setCurrentView('manualForm')}  // Changed from 'uploadForm' to 'manualForm'
        />
      )}
      
      {currentView === 'uploadForm' && (
        <UploadForm16 
          onBack={() => setCurrentView('panForm')}
          onSkip={() => setCurrentView('manualForm')}
          onProceed={() => setCurrentView('manualForm')}
        />
      )}
      
      {currentView === 'manualForm' && (
        <ManualFilingForm 
          formData={formData}
          setFormData={setFormData}
          onBack={() => setCurrentView('panForm')}
          onUploadForm16={() => setCurrentView('uploadForm')}
        />
      )}

      <Footer />
    </div>
  );
};

export default FilingDashboard;






//v1
// // FilingDashboard.jsx

// import React, { useState } from 'react';
// import NavbarAuth from '../components/formfilling/NavbarAuth';
// import Footer from '../components/landingpage/Footer';
// import PanLinkingForm from '../components/formfilling/PanLinkingForm';
// import UploadForm16 from '../components/formfilling/UploadForm16';
// import ManualFilingForm from '../components/formfilling/ManualFilingForm';

// const FilingDashboard = () => {
//   const [currentView, setCurrentView] = useState('panForm');

// const [formData, setFormData] = useState({});


//   return (
//     <div style={{ backgroundColor: '#ffffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
//       <NavbarAuth />
      
//       {currentView === 'panForm' && (
//         <PanLinkingForm 
//           setFormData={setFormData}   // ⭐ IMPORTANT
//           onSkip={() => setCurrentView('uploadForm')}
//           onUploadForm16={() => setCurrentView('uploadForm')}
//           onProceed={() => setCurrentView('uploadForm')}
//         />

//       )}
      
//      {currentView === 'uploadForm' && (
//         <UploadForm16 
//           onBack={() => setCurrentView('panForm')}
//           onSkip={() => setCurrentView('manualForm')}
//           onProceed={() => setCurrentView('manualForm')}
//         />
//       )}
      
//       {currentView === 'manualForm' && (
//         <ManualFilingForm 
//           formData={formData}
//           setFormData={setFormData}
//           onBack={() => setCurrentView('panForm')}
//           onUploadForm16={() => setCurrentView('uploadForm')}
//         />
//       )}

//       <Footer />
//     </div>
//   );
// };

// export default FilingDashboard;