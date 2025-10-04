import { InputField } from '../ui/InputField';

// A simple component to display data rows consistently
const DataRow = ({ label, value }) => (
    <div className="py-2 flex justify-between items-center border-b border-gray-100">
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-sm font-medium text-gray-800">Rs. {value}</p>
    </div>
);

// A variation for date display
const DataRowText = ({ label, value }) => (
    <div className="py-2 flex justify-between items-center border-b border-gray-100">
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-sm font-medium text-gray-800">{value}</p>
    </div>
);


export const PersonalInfoPage = ({ formData, setFormData, onSave, onBack }) => {
    const handleChange = (e) => {
        setFormData({
            ...formData,
            personal: { ...formData.personal, [e.target.name]: e.target.value }
        });
    };

    // Dummy data from the images, assuming it's passed via formData prop
    const incomeDetails = {
        grossSalary: '25,00,000',
        salaryAsPer17_1: '24,40,000',
        perquisitesAsPer17_2: '1,00,000',
        profitsInLieuOf17_3: '4,40,000',
        tdsDeducted: '1,00,000',
    };

    const taxSavings = {
        deduction80C: '1,50,000',
        deduction80CCC: '10,000',
        deduction80E: '40,000',
        deduction80CCD1: '10,000',
        deduction80CCD2: '20,000',
        deduction80TTA: '1,000',
    };

    const taxesPaid = {
        selfTax: {
            amount: '10,000',
            date: '12 January 2022'
        },
        tdsNonSalary: {
            amountPaid: '10,000',
            amountDeducted: '20,000',
            taxCredited: '5,000'
        },
        tcs: {
            amountPaid: '10,000',
            amountDeducted: '20,000',
            taxCredited: '5,000'
        }
    };

    return (
        <div className="p-4 sm:p-8">
            <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h1>
            <div className="bg-white p-8 rounded-2xl shadow-md">
                {/* Personal Info Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label="First Name" name="firstName" value={formData.personal.firstName} onChange={handleChange} />
                    <InputField label="Last Name" name="lastName" value={formData.personal.lastName} onChange={handleChange} />
                    <InputField label="Gender" name="gender" value={formData.personal.gender} onChange={handleChange} />
                    <InputField label="PAN" name="pan" value={formData.personal.pan} onChange={handleChange} disabled />
                    <InputField label="Date of Birth" name="dob" type="date" value={formData.personal.dob} onChange={handleChange} />
                    <InputField label="Father's Name" name="fatherName" value={formData.personal.fatherName} onChange={handleChange} />
                    <InputField label="Aadhaar Number" name="aadhaar" value={formData.personal.aadhaar} onChange={handleChange} colSpan="md:col-span-2" />
                </div>

                {/* Contact Details Section */}
                <div className="mt-8 pt-6 border-t">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Contact Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField label="Email" name="email" type="email" value={formData.personal.email} onChange={handleChange} />
                        <InputField label="Mobile Number" name="mobile" value={formData.personal.mobile} onChange={handleChange} />
                        <InputField label="Address" name="address" value={formData.personal.address} onChange={handleChange} colSpan="md:col-span-2" />
                    </div>
                </div>

                {/* --- DUMMY DATA SECTIONS START --- */}

                {/* Income Details Section */}
                <div className="mt-8 pt-6 border-t">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Income Details</h2>
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-600">Salary - Defmacro Private Ltd</h3>
                        <DataRow label="Gross Salary" value={incomeDetails.grossSalary} />
                        <DataRow label="Salary as per section 17 (1)" value={incomeDetails.salaryAsPer17_1} />
                        <DataRow label="Perquisites as section 17 (2)" value={incomeDetails.perquisitesAsPer17_2} />
                        <DataRow label="Profits in lieu of section 17 (3)" value={incomeDetails.profitsInLieuOf17_3} />
                        <DataRow label="TDS Deducted" value={incomeDetails.tdsDeducted} />
                    </div>
                </div>

                {/* Tax Savings Section */}
                <div className="mt-8 pt-6 border-t">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Tax Savings</h2>
                    <div className="space-y-4">
                         <h3 className="font-semibold text-gray-600">Deductions</h3>
                        <DataRow label="Deductions under Section 80C" value={taxSavings.deduction80C} />
                        <DataRow label="Deductions under Section 80CCC" value={taxSavings.deduction80CCC} />
                        <DataRow label="Deductions under Section 80E" value={taxSavings.deduction80E} />
                        <DataRow label="Deductions under Section 80CCD1" value={taxSavings.deduction80CCD1} />
                        <DataRow label="Deductions under Section 80CCD2" value={taxSavings.deduction80CCD2} />
                        <DataRow label="Deductions under Section 80TTA" value={taxSavings.deduction80TTA} />
                    </div>
                </div>

                {/* Taxes Paid Section */}
                 <div className="mt-8 pt-6 border-t">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Taxes Paid</h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-gray-600 mb-2">Self tax payments</h3>
                            <DataRow label="Amount" value={taxesPaid.selfTax.amount} />
                            <DataRowText label="Date" value={taxesPaid.selfTax.date} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-600 mb-2">TDS deducted on non-salary income</h3>
                            <DataRow label="Amount Paid" value={taxesPaid.tdsNonSalary.amountPaid} />
                            <DataRow label="Amount Deducted" value={taxesPaid.tdsNonSalary.amountDeducted} />
                            <DataRow label="Tax amount credited to current year" value={taxesPaid.tdsNonSalary.taxCredited} />
                        </div>
                         <div>
                            <h3 className="font-semibold text-gray-600 mb-2">Taxes Collected at Sources (TCS)</h3>
                            <DataRow label="Amount Paid" value={taxesPaid.tcs.amountPaid} />
                            <DataRow label="Amount Deducted" value={taxesPaid.tcs.amountDeducted} />
                            <DataRow label="Tax amount credited to current year" value={taxesPaid.tcs.taxCredited} />
                        </div>
                    </div>
                </div>
                
                {/* --- DUMMY DATA SECTIONS END --- */}

                <div className="mt-8 flex justify-end">
                    <button onClick={() => onSave('income')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                        Save & Continue
                    </button>
                </div>
            </div>
        </div>
    );
};