// ==========================================
// FILE: src/components/formfilling/UploadForm16.jsx (NEW)
// ==========================================
import React, { useState, useRef } from 'react';
import { Upload, File, X, Check } from 'lucide-react';
import PageWrapper from '../layout/PageWrapper';
import CenteredContentWrapper from '../layout/CenteredContentWrapper';
import FormHeader from '../layout/FormHeader';
import FormCard from '../layout/FormCard';

const UploadForm16 = ({ onBack, onSkip, onProceed }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    setIsUploading(true);
    
    setTimeout(() => {
      const newFiles = files.map(file => ({
        id: Date.now() + Math.random(),
        name: file.name,
        size: (file.size / 1024).toFixed(2) + ' KB',
        uploaded: true
      }));
      
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      setIsUploading(false);
    }, 1500);
  };

  const removeFile = (id) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== id));
  };

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  // Handle Continue with animation
  const handleProceed = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      onProceed();
    }, 300);
  };

  const handleSkip = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      onSkip();
    }, 300);
  };

  return (
    <PageWrapper>
      <div style={{
        animation: 'fadeIn 0.4s ease',
        opacity: isTransitioning ? 0 : 1,
        transition: 'opacity 0.3s ease'
      }}>
        <CenteredContentWrapper maxWidth="700px">
          <FormHeader 
            title="Upload Form-16"
            subtitle="Auto-fill your salary data"
            onBack={onBack}
            icon={Upload}
          />

          <FormCard>
            {/* Tips Box */}
            <div style={{
              backgroundColor: '#EFF6FF',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '30px',
              display: 'flex',
              gap: '15px',
              border: '1px solid #BFDBFE'
            }}>
              <ul style={{ 
                margin: 0, 
                paddingLeft: '20px', 
                color: '#1E40AF', 
                fontSize: '14px',
                fontFamily: 'Inter, sans-serif' 
              }}>
                <li style={{ marginBottom: '8px' }}>You can upload multiple Form 16's if you have switched jobs in this Financial Year.</li>
                <li>You should also upload the annexure if you have received it separately from your employer.</li>
              </ul>
            </div>

            {/* Upload Area */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              style={{
                border: isDragging ? '2px dashed #4A90E2' : '2px dashed #BFDBFE',
                borderRadius: '12px',
                padding: '60px 40px',
                textAlign: 'center',
                backgroundColor: isDragging ? '#EFF6FF' : 'white',
                marginBottom: '30px',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onClick={handleBrowseClick}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileInput}
                style={{ display: 'none' }}
              />
              
              {isUploading ? (
                <>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    border: '4px solid #E5E7EB',
                    borderTop: '4px solid #4A90E2',
                    borderRadius: '50%',
                    margin: '0 auto 20px',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  <p style={{ fontSize: '16px', color: '#314259', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
                    Uploading...
                  </p>
                </>
              ) : (
                <>
                  <Upload size={48} color="#4A90E2" style={{ margin: '0 auto 20px' }} />
                  <p style={{ fontSize: '16px', color: '#314259', marginBottom: '10px', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
                    Drop Form 16 here or click to select
                  </p>
                  <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '25px', fontFamily: 'Inter, sans-serif' }}>OR</p>
                  <button 
                    style={{
                      padding: '14px 40px',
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
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBrowseClick();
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
                    Browse Files
                  </button>
                </>
              )}
            </div>

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div style={{ marginBottom: '30px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#314259', marginBottom: '12px', fontFamily: 'Inter, sans-serif' }}>
                  Uploaded Files ({uploadedFiles.length})
                </h4>
                {uploadedFiles.map(file => (
                  <div 
                    key={file.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 16px',
                      backgroundColor: '#F8F9FF',
                      borderRadius: '8px',
                      marginBottom: '8px',
                      border: '1px solid #E5E7EB',
                      animation: 'slideIn 0.3s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        backgroundColor: '#EFF6FF',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <File size={20} color="#4A90E2" />
                      </div>
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: '500', color: '#314259', margin: 0, fontFamily: 'Inter, sans-serif' }}>
                          {file.name}
                        </p>
                        <p style={{ fontSize: '12px', color: '#64748B', margin: 0, fontFamily: 'Inter, sans-serif' }}>
                          {file.size}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        backgroundColor: '#10B981',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Check size={14} color="white" />
                      </div>
                      <button
                        onClick={() => removeFile(file.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          transition: 'transform 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <X size={18} color="#64748B" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Continue Button */}
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '30px' }}>
              <button
                onClick={handleSkip}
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
          </FormCard>
        </CenteredContentWrapper>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </PageWrapper>
  );
};

export default UploadForm16;



// import React, { useState, useRef } from 'react';
// import { ArrowLeft, Lightbulb, Upload, File, X, Check } from 'lucide-react';
// // import SupportSidebar from './SupportSidebar';

// const UploadForm16 = ({ onBack, onContinue }) => {
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [isDragging, setIsDragging] = useState(false);
//   const [isUploading, setIsUploading] = useState(false);
//   const fileInputRef = useRef(null);

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     setIsDragging(true);
//   };

//   const handleDragLeave = () => {
//     setIsDragging(false);
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setIsDragging(false);
//     const files = Array.from(e.dataTransfer.files);
//     handleFiles(files);
//   };

//   const handleFileInput = (e) => {
//     const files = Array.from(e.target.files);
//     handleFiles(files);
//   };

//   const handleFiles = (files) => {
//     setIsUploading(true);
    
//     // Simulate upload delay
//     setTimeout(() => {
//       const newFiles = files.map(file => ({
//         id: Date.now() + Math.random(),
//         name: file.name,
//         size: (file.size / 1024).toFixed(2) + ' KB',
//         uploaded: true
//       }));
      
//       setUploadedFiles([...uploadedFiles, ...newFiles]);
//       setIsUploading(false);
//     }, 1500);
//   };

//   const removeFile = (id) => {
//     setUploadedFiles(uploadedFiles.filter(file => file.id !== id));
//   };

//   const handleBrowseClick = () => {
//     fileInputRef.current.click();
//   };

//   return (
//     <div style={{ 
//       maxWidth: '1200px', 
//       margin: '0 auto', 
//       padding: '40px 20px', 
//       minHeight: '60vh',
//       backgroundColor: '#FFFFFF'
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
//                 transition: 'background-color 0.2s ease',
//                 fontFamily: 'Inter, sans-serif'
//               }}
//               onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
//               onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
//             >
//               <ArrowLeft size={24} color="#314259" />
//             </button>
//             <span style={{ fontSize: '24px', fontWeight: '600', color: '#314259', fontFamily: 'Inter, sans-serif' }}>
//               Upload Form-16 to auto-fill your data
//             </span>
//           </div>

//           <div style={{
//             backgroundColor: '#EFF6FF',
//             borderRadius: '12px',
//             padding: '20px',
//             marginBottom: '30px',
//             display: 'flex',
//             gap: '15px',
//             border: '1px solid #BFDBFE'
//           }}>
//             <Lightbulb size={24} color="#4A90E2" style={{ flexShrink: 0, marginTop: '2px' }} />
//             <ul style={{ 
//               margin: 0, 
//               paddingLeft: '20px', 
//               color: '#1E40AF', 
//               fontSize: '14px',
//               fontFamily: 'Inter, sans-serif' 
//             }}>
//               <li style={{ marginBottom: '8px' }}>You can upload multiple Form 16's if you have switched jobs in this Financial Year.</li>
//               <li>You should also upload the annexure if you have received it separately from your employer.</li>
//             </ul>
//           </div>

//           <div 
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={handleDrop}
//             style={{
//               border: isDragging ? '2px dashed #4A90E2' : '2px dashed #BFDBFE',
//               borderRadius: '12px',
//               padding: '60px 40px',
//               textAlign: 'center',
//               backgroundColor: isDragging ? '#EFF6FF' : 'white',
//               marginBottom: '30px',
//               transition: 'all 0.3s ease',
//               cursor: 'pointer'
//             }}
//             onClick={handleBrowseClick}
//           >
//             <input
//               ref={fileInputRef}
//               type="file"
//               multiple
//               accept=".pdf,.jpg,.jpeg,.png"
//               onChange={handleFileInput}
//               style={{ display: 'none' }}
//             />
            
//             {isUploading ? (
//               <>
//                 <div style={{
//                   width: '48px',
//                   height: '48px',
//                   border: '4px solid #E5E7EB',
//                   borderTop: '4px solid #4A90E2',
//                   borderRadius: '50%',
//                   margin: '0 auto 20px',
//                   animation: 'spin 1s linear infinite'
//                 }}></div>
//                 <style>{`
//                   @keyframes spin {
//                     0% { transform: rotate(0deg); }
//                     100% { transform: rotate(360deg); }
//                   }
//                 `}</style>
//                 <p style={{ fontSize: '16px', color: '#314259', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
//                   Uploading...
//                 </p>
//               </>
//             ) : (
//               <>
//                 <Upload size={48} color="#4A90E2" style={{ margin: '0 auto 20px' }} />
//                 <p style={{ fontSize: '16px', color: '#314259', marginBottom: '10px', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>
//                   Drop Form 16 here or click to select
//                 </p>
//                 <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '25px', fontFamily: 'Inter, sans-serif' }}>OR</p>
//                 <button 
//                     style={{
//                         padding: '14px 40px',
//                         border: 'none',
//                         backgroundColor: '#4A90E2',
//                         color: 'white',
//                         borderRadius: '8px',
//                         cursor: 'pointer',
//                         fontSize: '15px',
//                         fontWeight: '600',
//                         fontFamily: 'Inter, sans-serif',
//                         transition: 'all 0.3s ease'
//                     }}
//                     onClick={(e) => {
//                         e.stopPropagation(); // optional, just prevents triggering parent
//                         handleBrowseClick(); // ✅ opens the hidden input
//                     }}
//                     onMouseEnter={(e) => {
//                         e.currentTarget.style.backgroundColor = '#3B82F6';
//                         e.currentTarget.style.transform = 'translateY(-2px)';
//                         e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
//                     }}
//                     onMouseLeave={(e) => {
//                         e.currentTarget.style.backgroundColor = '#4A90E2';
//                         e.currentTarget.style.transform = 'translateY(0)';
//                         e.currentTarget.style.boxShadow = 'none';
//                     }}
//                     >
//                     Browse Files
//                 </button>


//               </>
//             )}
//           </div>

//           {uploadedFiles.length > 0 && (
//             <div style={{ marginBottom: '30px' }}>
//               <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#314259', marginBottom: '12px', fontFamily: 'Inter, sans-serif' }}>
//                 Uploaded Files ({uploadedFiles.length})
//               </h4>
//               {uploadedFiles.map(file => (
//                 <div 
//                   key={file.id}
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     padding: '12px 16px',
//                     backgroundColor: '#F8F9FF',
//                     borderRadius: '8px',
//                     marginBottom: '8px',
//                     border: '1px solid #E5E7EB'
//                   }}
//                 >
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                     <div style={{
//                       width: '36px',
//                       height: '36px',
//                       backgroundColor: '#EFF6FF',
//                       borderRadius: '6px',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center'
//                     }}>
//                       <File size={20} color="#4A90E2" />
//                     </div>
//                     <div>
//                       <p style={{ fontSize: '14px', fontWeight: '500', color: '#314259', margin: 0, fontFamily: 'Inter, sans-serif' }}>
//                         {file.name}
//                       </p>
//                       <p style={{ fontSize: '12px', color: '#64748B', margin: 0, fontFamily: 'Inter, sans-serif' }}>
//                         {file.size}
//                       </p>
//                     </div>
//                   </div>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                     <div style={{
//                       width: '20px',
//                       height: '20px',
//                       backgroundColor: '#10B981',
//                       borderRadius: '50%',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center'
//                     }}>
//                       <Check size={14} color="white" />
//                     </div>
//                     <button
//                       onClick={() => removeFile(file.id)}
//                       style={{
//                         background: 'none',
//                         border: 'none',
//                         cursor: 'pointer',
//                         padding: '4px',
//                         display: 'flex',
//                         alignItems: 'center'
//                       }}
//                     >
//                       <X size={18} color="#64748B" />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           <div style={{ textAlign: 'center' }}>
//             <button
//               onClick={onContinue}
//               style={{
//                 background: 'none',
//                 border: 'none',
//                 color: '#4A90E2',
//                 fontSize: '15px',
//                 fontWeight: '600',
//                 cursor: 'pointer',
//                 fontFamily: 'Inter, sans-serif',
//                 textDecoration: 'underline'
//               }}
//             >
//               Continue without Form 16
//             </button>
//           </div>
//         </div>

//         {/* <SupportSidebar /> */}
//       </div>
//     </div>
//   );
// };

// export default UploadForm16;


