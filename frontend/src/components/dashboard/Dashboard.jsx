import { CheckCircleIcon } from '../icons/CheckCircleIcon';

export const Dashboard = ({ setCurrentPage, formData }) => {
    const sections = [
        { id: 'pan-verification', title: 'PAN Verification', order: 0 },
        { id: 'personal', title: 'Personal Information', order: 1 },
        { id: 'income', title: 'Income Sources', order: 2 },
        { id: 'deductions', title: 'Tax Deductions', order: 3 },
        { id: 'summary', title: 'Tax Summary', order: 4 },
        { id: 'efile', title: 'E-File', order: 5 }
    ];
    
    const isSectionComplete = (sectionId) => {
        if (sectionId === 'pan-verification' && formData.personal.panVerified) return true;
        if (sectionId === 'personal' && formData.personal.firstName) return true;
        if (sectionId === 'income' && formData.income.grossSalary > 0) return true;
        if (sectionId === 'deductions' && formData.deductions.section80C > 0) return true;
        return false;
    }

    return (
        <div className="p-4 sm:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">File Your Income Tax Return</h1>
            <p className="text-gray-600 mb-8">For Assessment Year 2024-25 (FY 2023-24)</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sections.map(section => (
                    <div key={section.id} className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentPage(section.id)}>
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-gray-700">{section.title}</h2>
                            {isSectionComplete(section.id) && <CheckCircleIcon />}
                        </div>
                        <p className="text-gray-500 mt-2">Click to fill your details.</p>
                        <button className="mt-4 text-blue-600 font-semibold hover:text-blue-800">
                            {isSectionComplete(section.id) ? 'Edit Details' : 'Start Now'} &rarr;
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
