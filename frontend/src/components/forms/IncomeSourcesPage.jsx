import { InputField } from '../ui/InputField';

export const IncomeSourcesPage = ({ formData, setFormData, onSave, onBack }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ 
            ...formData, 
            income: { ...formData.income, [name]: parseFloat(value) || 0 } 
        });
    };

    return (
        <div className="p-4 sm:p-8">
            <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Income Sources (Salary)</h1>
            <div className="bg-white p-8 rounded-2xl shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label="Gross Salary" name="grossSalary" type="number" value={formData.income.grossSalary} onChange={handleChange} />
                    <InputField label="Allowances (not exempt)" name="allowances" type="number" value={formData.income.allowances} onChange={handleChange} />
                    <InputField label="Value of Perquisites" name="perquisites" type="number" value={formData.income.perquisites} onChange={handleChange} />
                    <InputField label="Profits in lieu of salary" name="profitsInLieu" type="number" value={formData.income.profitsInLieu} onChange={handleChange} />
                </div>
                <div className="mt-8 pt-6 border-t">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Other Income</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField label="Income from Other Sources" name="otherIncome" type="number" value={formData.income.otherIncome} onChange={handleChange} />
                    </div>
                </div>
                <div className="mt-8 flex justify-end">
                    <button onClick={() => onSave('deductions')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                        Save & Continue
                    </button>
                </div>
            </div>
        </div>
    );
};
