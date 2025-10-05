
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import { useState, useEffect } from 'react';


// const InfoIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-info-circle inline-block ml-1 text-gray-400" viewBox="0 0 16 16">
//         <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
//         <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.055.492.115.558.158.067.042.097.12.097.231v.005l-.001.002-.002.002-.005.003-.007.003-.01.004-.012.004-.015.004-.017.003-.02.003-.023.002h-.028a.5.5 0 0 1-.5-.5v-.006a.5.5 0 0 1 .5-.5c.293 0 .542.106.688.275l.158.188.45-1.355a.5.5 0 0 1 .914.405l-1.42 4.26a.5.5 0 0 1-.943.038l.142-1.355-.023-.024-.028-.024c-.03-.023-.06-.048-.088-.073a.5.5 0 0 0-.258-.192c-.17-.062-.398-.12-.668-.152zM8 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
//     </svg>
// );

// const CheckCircleIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-green-500" viewBox="0 0 16 16">
//         <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
//     </svg>
// );

// const SparkleIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="inline-block mr-2" viewBox="0 0 16 16">
//         <path d="M8 0a1.5 1.5 0 0 1 1.5 1.5V3h-3V1.5A1.5 1.5 0 0 1 8 0zM5.5 3a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5V1.5a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 0-.5.5V3zM3.5 6.5A.5.5 0 0 1 4 6h1.5a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.5-.5zm.5 3.5a.5.5 0 0 0-.5.5v1.5a.5.5 0 0 0 1 0V10a.5.5 0 0 0-.5-.5zM10 6.5a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H10.5a.5.5 0 0 1-.5-.5zm.5 3.5a.5.5 0 0 0-.5.5v1.5a.5.5 0 0 0 1 0V10a.5.5 0 0 0-.5-.5zM8 5a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-1 0V5.5A.5.5 0 0 1 8 5zm0 5a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-1 0v-1.5A.5.5 0 0 1 8 10z"/>
//     </svg>
// );


// // --- Main App Components ---

// const LoginPage = ({ setLoggedIn }) => {
//     return (
//         <div className="flex items-center justify-center min-h-screen bg-gray-50">
//             <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg">
//                 <div className="text-center">
//                     <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
//                     <p className="mt-2 text-sm text-gray-600">Sign in to continue your ITR filing</p>
//                 </div>
//                 <form className="mt-8 space-y-6">
//                     <div className="rounded-md shadow-sm -space-y-px">
//                         <div>
//                             <label htmlFor="email-address" className="sr-only">Email or Mobile</label>
//                             <input id="email-address" name="email" type="email" required className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" placeholder="Email or Mobile" />
//                         </div>
//                     </div>
//                     <div>
//                         <button type="button" onClick={() => setLoggedIn(true)} className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
//                             Continue
//                         </button>
//                     </div>
//                 </form>
//                 <div className="relative">
//                     <div className="absolute inset-0 flex items-center">
//                         <div className="w-full border-t border-gray-300"></div>
//                     </div>
//                     <div className="relative flex justify-center text-sm">
//                         <span className="px-2 bg-white text-gray-500">Or continue with</span>
//                     </div>
//                 </div>
//                 <div>
//                     <button type="button" onClick={() => setLoggedIn(true)} className="group relative w-full flex justify-center items-center py-3 px-4 border border-gray-300 text-sm font-semibold rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200">
//                         <svg className="w-5 h-5 mr-2" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
//                             <path fill="currentColor" d="M488 261.8C488 403.3 381.5 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 24.5 172.3 64.7l-72.3 72.3C325 124.3 289.4 104 248 104c-73.8 0-134.3 60.5-134.3 134.3S174.2 392.6 248 392.6c82.3 0 115.8-63.4 120-96.1H248v-87.3h236.1c2.3 12.7 3.9 26.1 3.9 40.2z"></path>
//                         </svg>
//                         Sign in with Google
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// const Dashboard = ({ setCurrentPage, formData }) => {
//     const sections = [
//         { id: 'personal', title: 'Personal Information' },
//         { id: 'income', title: 'Income Sources' },
//         { id: 'deductions', title: 'Tax Deductions' },
//         { id: 'summary', title: 'Tax Summary' },
//         { id: 'efile', title: 'E-File' }
//     ];
    
//     const isSectionComplete = (sectionId) => {
//         // Mock completion logic
//         if (sectionId === 'personal' && formData.personal.firstName) return true;
//         if (sectionId === 'income' && formData.income.grossSalary > 0) return true;
//         if (sectionId === 'deductions' && formData.deductions.section80C > 0) return true;
//         return false;
//     }

//     return (
//         <div className="p-4 sm:p-8">
//             <h1 className="text-3xl font-bold text-gray-800 mb-2">File Your Income Tax Return</h1>
//             <p className="text-gray-600 mb-8">For Assessment Year 2024-25 (FY 2023-24)</p>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {sections.map(section => (
//                     <div key={section.id} className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentPage(section.id)}>
//                         <div className="flex items-center justify-between">
//                             <h2 className="text-xl font-semibold text-gray-700">{section.title}</h2>
//                             {isSectionComplete(section.id) && <CheckCircleIcon />}
//                         </div>
//                         <p className="text-gray-500 mt-2">Click to fill your details.</p>
//                         <button className="mt-4 text-blue-600 font-semibold hover:text-blue-800">
//                             {isSectionComplete(section.id) ? 'Edit Details' : 'Start Now'} &rarr;
//                         </button>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// const PersonalInfoPage = ({ formData, setFormData, onSave, onBack }) => {
//     const handleChange = (e) => {
//         setFormData({ ...formData, personal: { ...formData.personal, [e.target.name]: e.target.value } });
//     };

//     return (
//         <div className="p-4 sm:p-8">
//             <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
//             <h1 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h1>
//             <div className="bg-white p-8 rounded-2xl shadow-md">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <InputField label="First Name" name="firstName" value={formData.personal.firstName} onChange={handleChange} />
//                     <InputField label="Last Name" name="lastName" value={formData.personal.lastName} onChange={handleChange} />
//                     <InputField label="Gender" name="gender" value={formData.personal.gender} onChange={handleChange} />
//                     <InputField label="PAN" name="pan" value={formData.personal.pan} onChange={handleChange} disabled />
//                     <InputField label="Date of Birth" name="dob" type="date" value={formData.personal.dob} onChange={handleChange} />
//                     <InputField label="Father's Name" name="fatherName" value={formData.personal.fatherName} onChange={handleChange} />
//                     <InputField label="Aadhaar Number" name="aadhaar" value={formData.personal.aadhaar} onChange={handleChange} colSpan="md:col-span-2" />
//                 </div>
//                 <div className="mt-8 pt-6 border-t">
//                     <h2 className="text-lg font-semibold text-gray-700 mb-4">Contact Details</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <InputField label="Email" name="email" type="email" value={formData.personal.email} onChange={handleChange} />
//                         <InputField label="Mobile Number" name="mobile" value={formData.personal.mobile} onChange={handleChange} />
//                         <InputField label="Address" name="address" value={formData.personal.address} onChange={handleChange} colSpan="md:col-span-2" />
//                     </div>
//                 </div>
//                 <div className="mt-8 flex justify-end">
//                     <button onClick={() => onSave('income')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">Save & Continue</button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// const IncomeSourcesPage = ({ formData, setFormData, onSave, onBack }) => {
//      const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, income: { ...formData.income, [name]: parseFloat(value) || 0 } });
//     };

//     return (
//         <div className="p-4 sm:p-8">
//             <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
//             <h1 className="text-2xl font-bold text-gray-800 mb-6">Income Sources (Salary)</h1>
//             <div className="bg-white p-8 rounded-2xl shadow-md">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <InputField label="Gross Salary" name="grossSalary" type="number" value={formData.income.grossSalary} onChange={handleChange} />
//                     <InputField label="Allowances (not exempt)" name="allowances" type="number" value={formData.income.allowances} onChange={handleChange} />
//                     <InputField label="Value of Perquisites" name="perquisites" type="number" value={formData.income.perquisites} onChange={handleChange} />
//                     <InputField label="Profits in lieu of salary" name="profitsInLieu" type="number" value={formData.income.profitsInLieu} onChange={handleChange} />
//                 </div>
//                  <div className="mt-8 pt-6 border-t">
//                     <h2 className="text-lg font-semibold text-gray-700 mb-4">Other Income</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                        <InputField label="Income from Other Sources" name="otherIncome" type="number" value={formData.income.otherIncome} onChange={handleChange} />
//                     </div>
//                 </div>
//                 <div className="mt-8 flex justify-end">
//                     <button onClick={() => onSave('deductions')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">Save & Continue</button>
//                 </div>
//             </div>
//         </div>
//     );
// }

// const DeductionsPage = ({ formData, setFormData, onSave, onBack, getTaxAdvice, taxAdvice, adviceLoading }) => {
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, deductions: { ...formData.deductions, [name]: parseFloat(value) || 0 } });
//     };

//     return (
//          <div className="p-4 sm:p-8">
//             <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
//             <h1 className="text-2xl font-bold text-gray-800 mb-6">Tax Deductions</h1>
//             <div className="bg-white p-8 rounded-2xl shadow-md">
//                  <p className="text-gray-600 mb-6">Enter your investments and expenses to claim deductions.</p>
//                 <div className="space-y-6">
//                     <InputField label="80C (LIC, PPF, EPF, etc.)" name="section80C" type="number" value={formData.deductions.section80C} onChange={handleChange} info="Max limit ₹1,50,000" />
//                     <InputField label="80D (Medical Insurance)" name="section80D" type="number" value={formData.deductions.section80D} onChange={handleChange} info="For self, family, and parents" />
//                     <InputField label="80G (Donations)" name="section80G" type="number" value={formData.deductions.section80G} onChange={handleChange} />
//                     <InputField label="80TTA (Savings Bank Interest)" name="section80TTA" type="number" value={formData.deductions.section80TTA} onChange={handleChange} info="Max limit ₹10,000" />
//                 </div>
                
//                 <div className="mt-8 pt-6 border-t">
//                     <button onClick={getTaxAdvice} disabled={adviceLoading} className="flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300">
//                         <SparkleIcon/>
//                         {adviceLoading ? 'Thinking...' : '✨ Get Tax Saving Advice'}
//                     </button>
//                     {adviceLoading && <div className="text-center mt-4">Analyzing your profile for savings...</div>}
//                     {taxAdvice && (
//                         <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
//                             <h3 className="font-bold text-purple-800 mb-2">Personalized Suggestions:</h3>
//                             <div className="text-purple-700 whitespace-pre-wrap">{taxAdvice}</div>
//                         </div>
//                     )}
//                 </div>

//                 <div className="mt-8 flex justify-end">
//                     <button onClick={() => onSave('summary')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">Save & Calculate Tax</button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// const TaxSummaryPage = ({ taxSummary, onSave, onBack, isLoading, getSummaryExplanation, summaryExplanation, explanationLoading }) => {
//     const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);

//     return (
//         <div className="p-4 sm:p-8">
//              <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
//              <h1 className="text-2xl font-bold text-gray-800 mb-6">Tax Summary</h1>
//              <div className="bg-white p-8 rounded-2xl shadow-md">
//                  {isLoading ? (
//                     <div className="flex justify-center items-center h-40">
//                         <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
//                     </div>
//                  ) : taxSummary ? (
//                     <div>
//                         <div className="space-y-4">
//                             <SummaryRow label="Total Income" value={formatCurrency(taxSummary.total_income)} />
//                             <SummaryRow label="Total Deductions" value={formatCurrency(taxSummary.total_deductions)} />
//                             <SummaryRow label="Taxable Income" value={formatCurrency(taxSummary.taxable_income)} />
//                             <SummaryRow label="Income Tax" value={formatCurrency(taxSummary.income_tax)} />
//                             <SummaryRow label="Surcharge" value={formatCurrency(taxSummary.surcharge)} />
//                             <SummaryRow label="Health & Education Cess (4%)" value={formatCurrency(taxSummary.cess)} />
//                             <SummaryRow label="Total Tax Liability" value={formatCurrency(taxSummary.total_tax)} isTotal={true} />
//                             <SummaryRow label="TDS (Tax Deducted at Source)" value={formatCurrency(taxSummary.tds)} />
//                             <SummaryRow label={taxSummary.net_tax_payable >= 0 ? "Net Tax Payable" : "Refund Amount"} value={formatCurrency(Math.abs(taxSummary.net_tax_payable))} isTotal={true} isPayable={taxSummary.net_tax_payable >= 0} />
//                         </div>
//                         <div className="mt-8 pt-6 border-t">
//                              <button onClick={getSummaryExplanation} disabled={explanationLoading} className="flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-300">
//                                 <SparkleIcon/>
//                                 {explanationLoading ? 'Explaining...' : '✨ Explain This Summary'}
//                             </button>
//                             {explanationLoading && <div className="text-center mt-4">Breaking it down for you...</div>}
//                             {summaryExplanation && (
//                                 <div className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-lg">
//                                     <h3 className="font-bold text-teal-800 mb-2">Simple Explanation:</h3>
//                                     <div className="text-teal-700 whitespace-pre-wrap">{summaryExplanation}</div>
//                                 </div>
//                             )}
//                         </div>
//                          <div className="mt-8 flex justify-end">
//                             <button onClick={() => onSave('efile')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">Proceed to E-File</button>
//                         </div>
//                     </div>
//                  ) : (
//                     <p className="text-gray-600">Please fill income and deduction details to see the summary.</p>
//                  )}
//              </div>
//         </div>
//     );
// };

// const EFilePage = ({ onBack, onFile }) => {
//     const [isFiled, setIsFiled] = useState(false);

//     const handleFile = () => {
//         // Simulate filing
//         setIsFiled(true);
//         onFile();
//     };
    
//     return (
//         <div className="p-4 sm:p-8">
//             <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
//             <h1 className="text-2xl font-bold text-gray-800 mb-6">E-File Your Return</h1>
//             <div className="bg-white p-8 rounded-2xl shadow-md text-center">
//                 {!isFiled ? (
//                     <>
//                         <p className="text-gray-700 text-lg mb-6">You are ready to file your Income Tax Return.</p>
//                         <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md text-left mb-8">
//                             <p className="font-bold">Disclaimer</p>
//                             <p>This is a demonstration. Clicking 'E-File Now' will simulate the filing process. No data will be sent to the Income Tax Department.</p>
//                         </div>
//                         <button onClick={handleFile} className="px-8 py-3 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-700 transition-colors">
//                             E-File Now
//                         </button>
//                     </>
//                 ) : (
//                     <>
//                         <CheckCircleIcon />
//                         <h2 className="text-2xl font-bold text-green-600 mt-4">Return Filed Successfully!</h2>
//                         <p className="text-gray-700 mt-2">Your acknowledgement number is <span className="font-mono bg-gray-200 p-1 rounded">ACK2024250012345</span>.</p>
//                         <p className="text-gray-600 mt-4">Please complete e-verification within 30 days.</p>
//                         <button onClick={onBack} className="mt-8 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">Back to Dashboard</button>
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// }

// // --- Generic UI Components ---
// const InputField = ({ label, name, type = "text", value, onChange, disabled, colSpan, info }) => (
//     <div className={colSpan}>
//         <label htmlFor={name} className="block text-sm font-medium text-gray-700">
//             {label}
//             {info && <span className="text-xs text-gray-500 ml-2">({info})</span>}
//         </label>
//         <input
//             type={type}
//             name={name}
//             id={name}
//             value={value}
//             onChange={onChange}
//             disabled={disabled}
//             className={`mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${disabled ? 'bg-gray-100' : ''}`}
//         />
//     </div>
// );

// const SummaryRow = ({ label, value, isTotal = false, isPayable }) => (
//     <div className={`flex justify-between items-center py-3 ${isTotal ? 'border-t-2 border-gray-300 pt-4 font-bold' : 'border-b border-gray-200'}`}>
//         <p className="text-gray-600">{label}</p>
//         <p className={`${isTotal && isPayable ? 'text-red-600' : (isTotal && !isPayable ? 'text-green-600' : 'text-gray-800')} text-lg font-medium`}>{value}</p>
//     </div>
// );


// function App() {
//   const [isLoggedIn, setLoggedIn] = useState(false);
//     const [currentPage, setCurrentPage] = useState('dashboard');
//     const [taxSummary, setTaxSummary] = useState(null);
//     const [isLoading, setIsLoading] = useState(false);
    
//     // State for Gemini Features
//     const [taxAdvice, setTaxAdvice] = useState('');
//     const [adviceLoading, setAdviceLoading] = useState(false);
//     const [summaryExplanation, setSummaryExplanation] = useState('');
//     const [explanationLoading, setExplanationLoading] = useState(false);

//     const [formData, setFormData] = useState({
//         personal: {
//             firstName: 'John', lastName: 'Doe', gender: 'Male', pan: 'ABCDE1234F', dob: '1990-01-01',
//             fatherName: 'Richard Doe', aadhaar: '1234 5678 9012', email: 'john.doe@example.com', mobile: '9876543210', address: '123 Main St, Anytown'
//         },
//         income: {
//             grossSalary: 750000, allowances: 50000, perquisites: 25000, profitsInLieu: 0, otherIncome: 15000,
//         },
//         deductions: {
//             section80C: 100000, section80D: 20000, section80G: 5000, section80TTA: 8000
//         }
//     });

//     // --- Mock API Functions ---
//     const getTaxAdvice = async () => {
//         setAdviceLoading(true);
//         setTaxAdvice('');
//         // Simulate network delay
//         setTimeout(() => {
//             const adviceText = `
// Here are a few potential tax-saving options based on your profile:

// * **Maximize 80C:** You've invested ₹1,00,000 in 80C. You can still invest ₹50,000 more to reach the full ₹1,50,000 limit. Consider options like ELSS or a 5-year tax-saving FD.

// * **Health Insurance (Section 80D):** You can claim up to ₹25,000 for premiums paid for yourself, spouse, and children. You've currently claimed ₹20,000.

// * **National Pension System (NPS):** You can claim an additional deduction of up to ₹50,000 under Section 80CCD(1B) by investing in NPS, over and above the 80C limit.

// _Disclaimer: This is AI-generated advice and not a substitute for professional financial guidance._`;
//             setTaxAdvice(adviceText);
//             setAdviceLoading(false);
//         }, 1500);
//     };

//     const getSummaryExplanation = async () => {
//         if (!taxSummary) return;
//         setExplanationLoading(true);
//         setSummaryExplanation('');
//         // Simulate network delay
//         setTimeout(() => {
//             const explanationText = `
// Of course! Here’s a simple breakdown of your tax summary:

// * **Total Income:** This is your gross income for the year (₹8,25,000) minus a standard deduction of ₹50,000, which comes to ₹7,75,000.

// * **Total Deductions:** This is the total amount of your eligible investments and expenses (₹1,33,000) that reduce your taxable income.

// * **Taxable Income:** This is the amount your tax is actually calculated on. For you, it's ₹6,42,000.

// * **Total Tax Liability:** This is the final tax amount you owe the government, including cess.

// * **Net Tax Payable:** After deducting the tax already paid via TDS (₹75,000), this is the remaining amount you still need to pay.`;
//             setSummaryExplanation(explanationText);
//             setExplanationLoading(false);
//         }, 1500);
//     };
    
//     const calculateMockTax = (currentFormData) => {
//         const { income, deductions } = currentFormData;
        
//         const gross_salary = income.grossSalary + income.allowances + income.perquisites + income.profitsInLieu;
//         const standard_deduction = 50000;
//         const income_from_salary = gross_salary - standard_deduction;
//         const gross_total_income = income_from_salary + income.otherIncome;

//         const ded_80c = Math.min(deductions.section80C, 150000);
//         const ded_80d = deductions.section80D;
//         const ded_80g = deductions.section80G;
//         const ded_80tta = Math.min(deductions.section80TTA, 10000);
//         const total_deductions = ded_80c + ded_80d + ded_80g + ded_80tta;

//         const taxable_income = Math.max(0, gross_total_income - total_deductions);

//         let income_tax = 0;
//         if (taxable_income > 1000000) {
//             income_tax = 112500 + (taxable_income - 1000000) * 0.30;
//         } else if (taxable_income > 500000) {
//             income_tax = 12500 + (taxable_income - 500000) * 0.20;
//         } else if (taxable_income > 250000) {
//             income_tax = (taxable_income - 250000) * 0.05;
//         }
        
//         if (taxable_income <= 500000) income_tax = 0;
            
//         const surcharge = 0;
//         const cess = income_tax * 0.04;
//         const total_tax = income_tax + surcharge + cess;
//         const tds = gross_salary * 0.10;
//         const net_tax_payable = total_tax - tds;

//         return {
//             total_income: gross_total_income, total_deductions: total_deductions,
//             taxable_income: taxable_income, income_tax: income_tax, surcharge: surcharge,
//             cess: cess, total_tax: total_tax, tds: tds, net_tax_payable: net_tax_payable
//         };
//     };

//     const handleSave = async (nextPage) => {
//         if (nextPage === 'summary') {
//             setIsLoading(true);
//             setCurrentPage('summary');
//             // Simulate network delay for calculation
//             setTimeout(() => {
//                 const summaryData = calculateMockTax(formData);
//                 setTaxSummary(summaryData);
//                 setIsLoading(false);
//             }, 1000);
//         } else {
//             setCurrentPage(nextPage);
//         }
//     };
    
//     const handleFileReturn = () => {
//         console.log("Filing return with data:", formData);
//         // This is a mock action, no data is sent.
//     };


//     const renderPage = () => {
//         switch (currentPage) {
//             case 'dashboard':
//                 return <Dashboard setCurrentPage={setCurrentPage} formData={formData} />;
//             case 'personal':
//                 return <PersonalInfoPage formData={formData} setFormData={setFormData} onSave={handleSave} onBack={() => setCurrentPage('dashboard')} />;
//             case 'income':
//                 return <IncomeSourcesPage formData={formData} setFormData={setFormData} onSave={handleSave} onBack={() => setCurrentPage('dashboard')} />;
//             case 'deductions':
//                 return <DeductionsPage 
//                             formData={formData} 
//                             setFormData={setFormData} 
//                             onSave={handleSave} 
//                             onBack={() => setCurrentPage('dashboard')}
//                             getTaxAdvice={getTaxAdvice}
//                             taxAdvice={taxAdvice}
//                             adviceLoading={adviceLoading}
//                         />;
//             case 'summary':
//                 return <TaxSummaryPage 
//                             taxSummary={taxSummary} 
//                             onSave={handleSave} 
//                             onBack={() => setCurrentPage('dashboard')} 
//                             isLoading={isLoading}
//                             getSummaryExplanation={getSummaryExplanation}
//                             summaryExplanation={summaryExplanation}
//                             explanationLoading={explanationLoading}
//                         />;
//             case 'efile':
//                 return <EFilePage onBack={() => setCurrentPage('dashboard')} onFile={handleFileReturn}/>;
//             default:
//                 return <Dashboard setCurrentPage={setCurrentPage} formData={formData} />;
//         }
//     };

//     if (!isLoggedIn) {
//         return <LoginPage setLoggedIn={setLoggedIn} />;
//     }

//     return (
//         <div className="min-h-screen bg-gray-100 font-sans">
//             <header className="bg-white shadow-sm">
//                 <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="flex justify-between items-center h-16">
//                         <div className="flex-shrink-0">
//                             <span className="text-2xl font-bold text-blue-600">TaxFile</span>
//                         </div>
//                         <div>
//                            <button onClick={() => { setLoggedIn(false); setCurrentPage('dashboard'); }} className="text-sm font-medium text-gray-600 hover:text-gray-900">Logout</button>
//                         </div>
//                     </div>
//                 </nav>
//             </header>
//             <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
//                 {renderPage()}
//             </main>
//         </div>
//     );
// }

// export default App
// ============================================
// src/App.jsx - Complete with Chatbot Integration
// ============================================
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Layout Components
import { Header } from './components/layout/Header';

// Auth Components
import { LoginPage } from './components/auth/LoginPage';

// Dashboard
import { Dashboard } from './components/dashboard/Dashboard';

// Form Pages
import { PANVerificationPage } from './components/forms/PANVerificationPage';
import { PersonalInfoPage } from './components/forms/PersonalInfoPage';
import { IncomeSourcesPage } from './components/forms/IncomeSourcesPage';
import { DeductionsPage } from './components/forms/DeductionsPage';
import { TaxSummaryPage } from './components/forms/TaxSummaryPage';
import { EFilePage } from './components/forms/EFilePage';

// Chatbot Components
import { TaxChatbot } from './components/chatbot/TaxChatbot';
import { ChatbotButton } from './components/chatbot/ChatbotButton';

// Utils
import { calculateMockTax } from './utils/taxCalculator';

// dashboard
import Home from './pages/Home';

// new inputs page
import FilingDashboard from './pages/FilingDashboard';
function App() {
    const [isLoggedIn, setLoggedIn] = useState(false);
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [taxSummary, setTaxSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    
    // State for AI Features
    const [taxAdvice, setTaxAdvice] = useState('');
    const [adviceLoading, setAdviceLoading] = useState(false);
    const [summaryExplanation, setSummaryExplanation] = useState('');
    const [explanationLoading, setExplanationLoading] = useState(false);
    
    // State for Chatbot
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);

    const [formData, setFormData] = useState({
        personal: {
            firstName: 'John',
            lastName: 'Doe',
            gender: 'Male',
            pan: '',
            dob: '',
            fatherName: 'Richard Doe',
            aadhaar: '1234 5678 9012',
            email: 'john.doe@example.com',
            mobile: '9876543210',
            address: '123 Main St, Anytown',
            panVerified: false
        },
        income: {
            grossSalary: 750000,
            allowances: 50000,
            perquisites: 25000,
            profitsInLieu: 0,
            otherIncome: 15000,
        },
        deductions: {
            section80C: 100000,
            section80D: 20000,
            section80G: 5000,
            section80TTA: 8000
        }
    });

    // --- AI Feature Functions ---
    const getTaxAdvice = async () => {
        setAdviceLoading(true);
        setTaxAdvice('');
        
        // Simulate network delay
        setTimeout(() => {
            const adviceText = `
Here are a few potential tax-saving options based on your profile:

* **Maximize 80C:** You've invested ₹1,00,000 in 80C. You can still invest ₹50,000 more to reach the full ₹1,50,000 limit. Consider options like ELSS or a 5-year tax-saving FD.

* **Health Insurance (Section 80D):** You can claim up to ₹25,000 for premiums paid for yourself, spouse, and children. You've currently claimed ₹20,000.

* **National Pension System (NPS):** You can claim an additional deduction of up to ₹50,000 under Section 80CCD(1B) by investing in NPS, over and above the 80C limit.

_Disclaimer: This is AI-generated advice and not a substitute for professional financial guidance._`;
            setTaxAdvice(adviceText);
            setAdviceLoading(false);
        }, 1500);
    };

    const getSummaryExplanation = async () => {
        if (!taxSummary) return;
        setExplanationLoading(true);
        setSummaryExplanation('');
        
        // Simulate network delay
        setTimeout(() => {
            const explanationText = `
Of course! Here's a simple breakdown of your tax summary:

* **Total Income:** This is your gross income for the year (₹8,25,000) minus a standard deduction of ₹50,000, which comes to ₹7,75,000.

* **Total Deductions:** This is the total amount of your eligible investments and expenses (₹1,33,000) that reduce your taxable income.

* **Taxable Income:** This is the amount your tax is actually calculated on. For you, it's ₹6,42,000.

* **Total Tax Liability:** This is the final tax amount you owe the government, including cess.

* **Net Tax Payable:** After deducting the tax already paid via TDS (₹75,000), this is the remaining amount you still need to pay.`;
            setSummaryExplanation(explanationText);
            setExplanationLoading(false);
        }, 1500);
    };

    // --- Navigation Functions ---
    const handleSave = async (nextPage) => {
        if (nextPage === 'summary') {
            setIsLoading(true);
            setCurrentPage('summary');
            
            // Simulate network delay for calculation
            setTimeout(() => {
                const summaryData = calculateMockTax(formData);
                setTaxSummary(summaryData);
                setIsLoading(false);
            }, 1000);
        } else {
            setCurrentPage(nextPage);
        }
    };
    
    const handleFileReturn = () => {
        console.log("Filing return with data:", formData);
        // This is a mock action, no data is sent.
    };

    const handleLogout = () => {
        setLoggedIn(false);
        setCurrentPage('dashboard');
    };

    // --- Page Rendering ---
    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <Dashboard setCurrentPage={setCurrentPage} formData={formData} />;
            
            case 'pan-verification':
                return (
                    <PANVerificationPage
                        formData={formData}
                        setFormData={setFormData}
                        onSave={handleSave}
                        onBack={() => setCurrentPage('dashboard')}
                    />
                );
            
            case 'personal':
                return (
                    <PersonalInfoPage 
                        formData={formData} 
                        setFormData={setFormData} 
                        onSave={handleSave} 
                        onBack={() => setCurrentPage('dashboard')} 
                    />
                );
            
            case 'income':
                return (
                    <IncomeSourcesPage 
                        formData={formData} 
                        setFormData={setFormData} 
                        onSave={handleSave} 
                        onBack={() => setCurrentPage('dashboard')} 
                    />
                );
            
            case 'deductions':
                return (
                    <DeductionsPage 
                        formData={formData} 
                        setFormData={setFormData} 
                        onSave={handleSave} 
                        onBack={() => setCurrentPage('dashboard')}
                        getTaxAdvice={getTaxAdvice}
                        taxAdvice={taxAdvice}
                        adviceLoading={adviceLoading}
                    />
                );
            
            case 'summary':
                return (
                    <TaxSummaryPage 
                        taxSummary={taxSummary} 
                        onSave={handleSave} 
                        onBack={() => setCurrentPage('dashboard')} 
                        isLoading={isLoading}
                        getSummaryExplanation={getSummaryExplanation}
                        summaryExplanation={summaryExplanation}
                        explanationLoading={explanationLoading}
                    />
                );
            
            case 'efile':
                return (
                    <EFilePage 
                        onBack={() => setCurrentPage('dashboard')} 
                        onFile={handleFileReturn}
                    />
                );
            
            default:
                return <Dashboard setCurrentPage={setCurrentPage} formData={formData} />;
        }
    };

    // // --- Main Render ---
    // if (!isLoggedIn) {
    //     return <LoginPage setLoggedIn={setLoggedIn} />;
    // }

    // return (
    //     <div className="min-h-screen bg-gray-100 font-sans">
    //         <Header onLogout={handleLogout} />
    //         <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
    //             {renderPage()}
    //         </main>
            
    //         {/* Chatbot Components */}
    //         <ChatbotButton onClick={() => setIsChatbotOpen(true)} />
    //         <TaxChatbot 
    //             isOpen={isChatbotOpen} 
    //             onClose={() => setIsChatbotOpen(false)}
    //             formData={formData}
    //         />
    //     </div>
    // );

   return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/filing" element={<FilingDashboard />} />
                <Route path="/dashboard" element={
                    !isLoggedIn ? (
                        <LoginPage setLoggedIn={setLoggedIn} />
                    ) : (
                        <div className="min-h-screen bg-gray-100 font-sans">
                            <Header onLogout={handleLogout} />
                            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                {renderPage()}
                            </main>
                            
                            {/* Chatbot Components */}
                            <ChatbotButton onClick={() => setIsChatbotOpen(true)} />
                            <TaxChatbot 
                                isOpen={isChatbotOpen} 
                                onClose={() => setIsChatbotOpen(false)}
                                formData={formData}
                            />
                        </div>
                    )
                } />
            </Routes>
        </BrowserRouter>
    );

}

export default App;