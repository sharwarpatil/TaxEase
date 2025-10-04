import { InputField } from '../ui/InputField';
import { SparkleIcon } from '../icons/SparkleIcon';

export const DeductionsPage = ({ 
    formData, 
    setFormData, 
    onSave, 
    onBack, 
    getTaxAdvice, 
    taxAdvice, 
    adviceLoading 
}) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ 
            ...formData, 
            deductions: { ...formData.deductions, [name]: parseFloat(value) || 0 } 
        });
    };

    return (
        <div className="p-4 sm:p-8">
            <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Tax Deductions</h1>
            <div className="bg-white p-8 rounded-2xl shadow-md">
                <p className="text-gray-600 mb-6">Enter your investments and expenses to claim deductions.</p>
                <div className="space-y-6">
                    <InputField label="80C (LIC, PPF, EPF, etc.)" name="section80C" type="number" value={formData.deductions.section80C} onChange={handleChange} info="Max limit ₹1,50,000" />
                    <InputField label="80D (Medical Insurance)" name="section80D" type="number" value={formData.deductions.section80D} onChange={handleChange} info="For self, family, and parents" />
                    <InputField label="80G (Donations)" name="section80G" type="number" value={formData.deductions.section80G} onChange={handleChange} />
                    <InputField label="80TTA (Savings Bank Interest)" name="section80TTA" type="number" value={formData.deductions.section80TTA} onChange={handleChange} info="Max limit ₹10,000" />
                </div>
                
                <div className="mt-8 pt-6 border-t">
                    <button onClick={getTaxAdvice} disabled={adviceLoading} className="flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300">
                        <SparkleIcon/>
                        {adviceLoading ? 'Thinking...' : '✨ Get Tax Saving Advice'}
                    </button>
                    {adviceLoading && <div className="text-center mt-4">Analyzing your profile for savings...</div>}
                    {taxAdvice && (
                        <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <h3 className="font-bold text-purple-800 mb-2">Personalized Suggestions:</h3>
                            <div className="text-purple-700 whitespace-pre-wrap">{taxAdvice}</div>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex justify-end">
                    <button onClick={() => onSave('summary')} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                        Save & Calculate Tax
                    </button>
                </div>
            </div>
        </div>
    );
};