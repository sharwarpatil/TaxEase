import { useState } from 'react';

export const PANVerificationPage = ({ formData, setFormData, onSave, onBack }) => {
    const [panNumber, setPanNumber] = useState(formData.personal.pan || '');
    const [dateOfBirth, setDateOfBirth] = useState(formData.personal.dob || '');
    const [otpMethod, setOtpMethod] = useState('it-department');
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');

    const handleGetOTP = () => {
        if (!panNumber || !dateOfBirth) {
            alert('Please enter PAN and Date of Birth');
            return;
        }
        // Simulate OTP sending
        setOtpSent(true);
        alert('OTP sent successfully!');
    };

    const handleVerifyOTP = () => {
        if (otp.length === 6) {
            // Update form data
            setFormData({
                ...formData,
                personal: {
                    ...formData.personal,
                    pan: panNumber,
                    dob: dateOfBirth,
                    panVerified: true
                }
            });
            // Navigate to next page
            onSave('personal');
        } else {
            alert('Please enter a valid 6-digit OTP');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                {/* Header */}
                <div className="flex items-center mb-8">
                    <button 
                        onClick={onBack} 
                        className="text-gray-600 hover:text-gray-900 mr-4"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
                        </svg>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Link your PAN to e-file</h1>
                        <a href="#" className="text-blue-600 text-sm hover:underline">Learn More</a>
                    </div>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
                    {/* PAN Details Section */}
                    <div className="mb-8">
                        <div className="flex items-start mb-6">
                            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-teal-600" viewBox="0 0 16 16">
                                    <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
                                    <path d="M6.854 4.646a.5.5 0 0 1 0 .708L4.207 8l2.647 2.646a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 0 1 .708 0zm2.292 0a.5.5 0 0 0 0 .708L11.793 8l-2.647 2.646a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708 0z"/>
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                                    Provide your PAN details
                                </h2>
                                <p className="text-gray-600 text-sm">
                                    To register you with the IT Department. <a href="#" className="text-blue-600 hover:underline">Learn More</a>
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* PAN Card Number */}
                            <div>
                                <label htmlFor="pan" className="block text-sm font-medium text-gray-700 mb-2">
                                    PAN Card Number
                                </label>
                                <input
                                    type="text"
                                    id="pan"
                                    value={panNumber}
                                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                                    placeholder="Enter 10 digit PAN"
                                    maxLength="10"
                                    className="w-full px-4 py-3 border-2 border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            {/* Date of Birth */}
                            <div>
                                <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-2">
                                    Date of Birth
                                </label>
                                <input
                                    type="text"
                                    id="dob"
                                    value={dateOfBirth}
                                    onChange={(e) => setDateOfBirth(e.target.value)}
                                    placeholder="DD/MM/YYYY"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Specify date in a format like 25/03/1987
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* OTP Method Section */}
                    <div className="mb-6">
                        <div className="flex items-start mb-6">
                            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-teal-600" viewBox="0 0 16 16">
                                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
                                </svg>
                            </div>
                            <div className="flex-1">
                                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                                    Choose a method to verify OTP
                                </h2>
                                <p className="text-gray-600 text-sm">
                                    OTP helps to verify your identity with the Income Tax Department.
                                </p>
                            </div>
                        </div>

                        {/* Radio Options */}
                        <div className="space-y-4">
                            <label className="flex items-center cursor-pointer group">
                                <input
                                    type="radio"
                                    name="otp-method"
                                    value="it-department"
                                    checked={otpMethod === 'it-department'}
                                    onChange={(e) => setOtpMethod(e.target.value)}
                                    className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="ml-3 text-gray-700 font-medium">
                                    IT Department registered mobile number
                                </span>
                                <span className="ml-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                    Recommended
                                </span>
                            </label>

                            <label className="flex items-center cursor-pointer group">
                                <input
                                    type="radio"
                                    name="otp-method"
                                    value="aadhaar"
                                    checked={otpMethod === 'aadhaar'}
                                    onChange={(e) => setOtpMethod(e.target.value)}
                                    className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="ml-3 text-gray-700 font-medium">
                                    Aadhaar registered mobile number
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* OTP Input (shows after clicking Get OTP) */}
                    {otpSent && (
                        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                                Enter OTP
                            </label>
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    id="otp"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="Enter 6-digit OTP"
                                    maxLength="6"
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button
                                    onClick={handleVerifyOTP}
                                    className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Verify OTP
                                </button>
                            </div>
                            <p className="text-xs text-gray-600 mt-2">
                                Didn't receive OTP? <button onClick={handleGetOTP} className="text-blue-600 hover:underline">Resend</button>
                            </p>
                        </div>
                    )}

                    {/* Security Info */}
                    <div className="flex items-start p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-blue-600 mr-3 mt-0.5 flex-shrink-0" viewBox="0 0 16 16">
                            <path d="M5.338 1.59a61.44 61.44 0 0 0-2.837.856.481.481 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.725 10.725 0 0 0 2.287 2.233c.346.244.652.42.893.533.12.057.218.095.293.118a.55.55 0 0 0 .101.025.615.615 0 0 0 .1-.025c.076-.023.174-.061.294-.118.24-.113.547-.29.893-.533a10.726 10.726 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.775 11.775 0 0 1-2.517 2.453 7.159 7.159 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7.158 7.158 0 0 1-1.048-.625 11.777 11.777 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 62.456 62.456 0 0 1 5.072.56z"/>
                            <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
                        </svg>
                        <p className="text-sm text-blue-900">
                            <span className="font-semibold">Cleartax is a Government authorized ERI license holder.</span> Your data is 100% secure with Cleartax.
                        </p>
                    </div>
                </div>

                {/* Get OTP Button */}
                {!otpSent && (
                    <div className="flex justify-end">
                        <button
                            onClick={handleGetOTP}
                            className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors shadow-md"
                        >
                            Get OTP
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
