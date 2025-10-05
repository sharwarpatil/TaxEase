import { useState } from 'react';

export const DocumentUpload = ({ formData, setFormData, onComplete, onSkip }) => {
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [extracting, setExtracting] = useState(false);
    const [extractedData, setExtractedData] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState(null);

    const documentTypes = [
        { id: 'form16', label: 'Form 16', icon: '📄' },
        { id: 'form26as', label: 'Form 26AS', icon: '📋' },
        { id: 'salarySlip', label: 'Salary Slip', icon: '💰' },
        { id: 'investmentProof', label: 'Investment Proof', icon: '📊' },
        { id: 'rentReceipt', label: 'Rent Receipt', icon: '🏠' },
        { id: 'interestCertificate', label: 'Interest Certificate', icon: '🏦' }
    ];

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleFiles = async (files) => {
        setUploading(true);
        setError(null);
        const uploadFormData = new FormData();
        
        try {
            Array.from(files).forEach(file => {
                uploadFormData.append('files', file);
            });
            uploadFormData.append('email', 'user@example.com');

            const response = await fetch('http://localhost:5000/api/uploadDocuments', {
                method: 'POST',
                body: uploadFormData
            });
            
            if (!response.ok) {
                throw new Error(`Upload failed: ${response.statusText}`);
            }
            
            const data = await response.json();
            
            if (data.files && Array.isArray(data.files)) {
                setUploadedFiles(prev => [...prev, ...data.files]);
            } else {
                throw new Error('Invalid response format');
            }
        } catch (error) {
            console.error('Upload error:', error);
            setError(`Upload failed: ${error.message}`);
            alert('Upload failed. Please check if backend is running on port 5000.');
        } finally {
            setUploading(false);
        }
    };

    const handleFileSelect = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFiles(e.target.files);
        }
    };

    const selectDocumentType = async (fileId, docType) => {
        try {
            const updatedFiles = uploadedFiles.map(file => 
                file.id === fileId ? { ...file, type: docType } : file
            );
            setUploadedFiles(updatedFiles);

            if (docType === 'form16') {
                await extractDataFromDocument(fileId);
            }
        } catch (error) {
            console.error('Error selecting document type:', error);
            setError(`Error: ${error.message}`);
        }
    };

    const extractDataFromDocument = async (fileId) => {
        setExtracting(true);
        setError(null);
        
        try {
            const response = await fetch('http://localhost:5000/api/extractDocumentData', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ file_id: fileId })
            });
            
            if (!response.ok) {
                throw new Error(`Extraction failed: ${response.statusText}`);
            }
            
            const data = await response.json();
            const extracted = data.extracted_data;
            
            if (!extracted) {
                throw new Error('No data extracted from document');
            }
            
            setExtractedData(extracted);
            
            // Auto-fill form data safely
            setFormData(prev => ({
                ...prev,
                personal: {
                    ...prev.personal,
                    firstName: extracted.name?.split(' ')[0] || prev.personal.firstName,
                    lastName: extracted.name?.split(' ').slice(1).join(' ') || prev.personal.lastName,
                    pan: extracted.pan || prev.personal.pan,
                    aadhaar: extracted.aadhaar || prev.personal.aadhaar,
                    address: extracted.address || prev.personal.address
                },
                income: {
                    ...prev.income,
                    grossSalary: extracted.gross_salary || prev.income.grossSalary,
                    allowances: extracted.allowances || prev.income.allowances,
                    perquisites: extracted.perquisites || prev.income.perquisites,
                    profitsInLieu: extracted.profits_in_lieu || prev.income.profitsInLieu
                },
                deductions: {
                    ...prev.deductions,
                    section80C: extracted.section_80C || prev.deductions.section80C,
                    section80D: extracted.section_80D || prev.deductions.section80D,
                    section80G: extracted.section_80G || prev.deductions.section80G,
                    section80TTA: extracted.section_80TTA || prev.deductions.section80TTA,
                    hra: extracted.hra || prev.deductions.hra,
                    nps: extracted.nps || prev.deductions.nps
                }
            }));
            
        } catch (error) {
            console.error('Extraction error:', error);
            setError(`Extraction failed: ${error.message}`);
        } finally {
            setExtracting(false);
        }
    };

    const removeFile = (fileId) => {
        setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
        if (extractedData) {
            setExtractedData(null);
        }
    };

    const handleContinue = () => {
        if (uploadedFiles.length > 0 && extractedData) {
            onComplete(true);
        } else {
            alert('Please upload Form 16 and select document type, or skip to manual entry.');
        }
    };

    const handleSkip = () => {
        onSkip();
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 mb-1">Upload Documents</h1>
                    <p className="text-sm text-gray-600">Upload Form 16 for automatic data extraction, or skip to manual entry</p>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                        <p className="text-sm text-red-700">❌ {error}</p>
                    </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h3 className="text-sm font-semibold text-blue-800 mb-2">💡 Quick Tip:</h3>
                    <p className="text-xs text-blue-700">Upload your Form 16 to automatically fill income and deduction details. You can always edit them later.</p>
                </div>

                <div 
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                        dragActive 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-300 bg-white'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <div className="mb-4">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-3xl">📁</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                            Drop your Form 16 here
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                            or browse from your computer
                        </p>
                    </div>

                    <label className="cursor-pointer">
                        <input
                            type="file"
                            multiple
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileSelect}
                            className="hidden"
                            disabled={uploading}
                        />
                        <span className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400">
                            {uploading ? 'Uploading...' : 'Browse Files'}
                        </span>
                    </label>

                    <p className="text-xs text-gray-500 mt-4">
                        Supported formats: PDF, JPG, PNG (Max 10MB per file)
                    </p>
                </div>

                {uploadedFiles.length > 0 && (
                    <div className="mt-6 bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">
                            Uploaded Documents ({uploadedFiles.length})
                        </h3>

                        <div className="space-y-3">
                            {uploadedFiles.map((file, idx) => (
                                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center space-x-3 flex-1">
                                            <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                                                <span className="text-xl">📄</span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-800">{file.filename}</p>
                                                <p className="text-xs text-gray-500">
                                                    {file.uploaded_at} • {(file.size / 1024).toFixed(1)} KB
                                                </p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => removeFile(file.id)}
                                            className="text-red-600 hover:text-red-800 text-sm"
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <label className="text-xs text-gray-600">Document Type:</label>
                                        <select
                                            value={file.type || ''}
                                            onChange={(e) => selectDocumentType(file.id, e.target.value)}
                                            className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Select Type</option>
                                            {documentTypes.map(doc => (
                                                <option key={doc.id} value={doc.id}>
                                                    {doc.icon} {doc.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {file.type === 'form16' && extracting && (
                                        <div className="mt-3 bg-blue-50 border border-blue-200 rounded p-3">
                                            <p className="text-xs text-blue-700">
                                                🤖 Extracting data from Form 16...
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {extractedData && (
                    <div className="mt-6 bg-green-50 border border-green-200 rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                            <span className="mr-2">✅</span>
                            Data Extracted Successfully
                        </h3>

                        {/* Personal Information */}
                        <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Personal Information</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">Name</p>
                                    <p className="text-sm font-bold text-gray-800">{extractedData.name || 'N/A'}</p>
                                </div>
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">PAN</p>
                                    <p className="text-sm font-bold text-gray-800">{extractedData.pan || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        {/* Income Details */}
                        <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Income Details</h4>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">Gross Salary</p>
                                    <p className="text-sm font-bold text-gray-800">₹{(extractedData.gross_salary || 0).toLocaleString()}</p>
                                </div>
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">Allowances</p>
                                    <p className="text-sm font-bold text-gray-800">₹{(extractedData.allowances || 0).toLocaleString()}</p>
                                </div>
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">TDS</p>
                                    <p className="text-sm font-bold text-gray-800">₹{(extractedData.tds || 0).toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        {/* Deductions */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Deductions</h4>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">Section 80C</p>
                                    <p className="text-sm font-bold text-gray-800">₹{(extractedData.section_80C || 0).toLocaleString()}</p>
                                </div>
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">Section 80D</p>
                                    <p className="text-sm font-bold text-gray-800">₹{(extractedData.section_80D || 0).toLocaleString()}</p>
                                </div>
                                <div className="bg-white p-3 rounded-lg">
                                    <p className="text-xs text-gray-600">HRA</p>
                                    <p className="text-sm font-bold text-gray-800">₹{(extractedData.hra || 0).toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-green-700 mt-4">
                            ℹ️ All data has been auto-filled. You can review and edit before filing.
                        </p>
                    </div>
                )}

                <div className="mt-6 flex justify-between">
                    <button 
                        onClick={handleSkip}
                        className="text-gray-600 hover:text-gray-800 font-semibold border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Skip & Enter Manually
                    </button>
                    <button 
                        onClick={handleContinue}
                        disabled={uploadedFiles.length === 0}
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        {extractedData ? 'Continue with Extracted Data →' : 'Continue →'}
                    </button>
                </div>
            </div>
        </div>
    );
};
