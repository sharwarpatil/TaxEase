// FilingDashboard.jsx

import React, { useState } from 'react';
import NavbarAuth from '../components/formfilling/NavbarAuth';
import Footer from '../components/landingpage/Footer';
import PanLinkingForm from '../components/formfilling/PanLinkingForm';
import UploadForm16 from '../components/formfilling/UploadForm16';
import ManualFilingForm from '../components/formfilling/ManualFilingForm';

const FilingDashboard = () => {
  const [currentView, setCurrentView] = useState('panForm');

  return (
    <div style={{ backgroundColor: '#ffffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavbarAuth />
      
      {currentView === 'panForm' && (
        <PanLinkingForm 
          onSkip={() => setCurrentView('manualForm')}
          onUploadForm16={() => setCurrentView('uploadForm')}
          onProceed={() => setCurrentView('manualForm')}
        />
      )}
      
      {currentView === 'uploadForm' && (
        <UploadForm16 
          onBack={() => setCurrentView('panForm')}
          onContinue={() => setCurrentView('manualForm')}
        />
      )}
      
      {currentView === 'manualForm' && (
        <ManualFilingForm 
          onBack={() => setCurrentView('panForm')}
        />
      )}
      
      <Footer />
    </div>
  );
};

export default FilingDashboard;