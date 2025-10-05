import { CheckCircleIcon } from '../icons/CheckCircleIcon';
import { useState, useEffect } from 'react';

const FilingProgress = ({ formData }) => {
    const sections = [
        { key: 'panVerified', label: 'PAN Verified' },
        { key: 'personal', label: 'Personal Info', check: formData.personal.firstName },
        { key: 'income', label: 'Income Details', check: formData.income.grossSalary > 0 },
        { key: 'deductions', label: 'Deductions', check: formData.deductions.section80C > 0 }
    ];
    
    const completed = sections.filter(s => s.check || formData.personal[s.key]).length;
    const progress = (completed / sections.length) * 100;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold">Filing Progress</h3>
                <span className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                    className="bg-blue-600 h-3 rounded-full transition-all duration-500" 
                    style={{width: `${progress}%`}}
                ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">{completed} of {sections.length} sections completed</p>
        </div>
    );
};

const RegimeComparison = ({ formData }) => {
    const calcOldRegime = (income, deductions) => {
        const taxable = income - deductions;
        if (taxable <= 250000) return 0;
        if (taxable <= 500000) return (taxable - 250000) * 0.05;
        if (taxable <= 1000000) return 12500 + (taxable - 500000) * 0.2;
        return 112500 + (taxable - 1000000) * 0.3;
    };

    const calcNewRegime = (income) => {
        if (income <= 250000) return 0;
        if (income <= 500000) return (income - 250000) * 0.05;
        if (income <= 750000) return 12500 + (income - 500000) * 0.10;
        if (income <= 1000000) return 37500 + (income - 750000) * 0.15;
        if (income <= 1250000) return 75000 + (income - 1000000) * 0.20;
        if (income <= 1500000) return 125000 + (income - 1250000) * 0.25;
        return 187500 + (income - 1500000) * 0.30;
    };

    const totalDeductions = formData.deductions.section80C + 
                           formData.deductions.section80D +
                           (formData.deductions.hra || 0);
    
    const oldTax = calcOldRegime(formData.income.grossSalary, totalDeductions);
    const newTax = calcNewRegime(formData.income.grossSalary);
    const bestRegime = oldTax < newTax ? 'Old' : 'New';
    const savings = Math.abs(oldTax - newTax);

    return (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl shadow-md h-full">
            <h3 className="text-lg font-semibold mb-4">Regime Comparison</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
                <div className={`p-4 rounded-lg border-2 transition-all ${bestRegime === 'Old' ? 'border-green-500 bg-green-50' : 'border-blue-200 bg-white'}`}>
                    <div className="text-xs text-gray-600 mb-1">Old Regime</div>
                    <div className="text-2xl font-bold text-gray-800 mb-1">
                        ₹{Math.round(oldTax).toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">With deductions</div>
                    {bestRegime === 'Old' && (
                        <div className="mt-2 text-xs font-semibold text-green-600">✓ Recommended</div>
                    )}
                </div>

                <div className={`p-4 rounded-lg border-2 transition-all ${bestRegime === 'New' ? 'border-green-500 bg-green-50' : 'border-purple-200 bg-white'}`}>
                    <div className="text-xs text-gray-600 mb-1">New Regime</div>
                    <div className="text-2xl font-bold text-gray-800 mb-1">
                        ₹{Math.round(newTax).toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">Lower rates</div>
                    {bestRegime === 'New' && (
                        <div className="mt-2 text-xs font-semibold text-green-600">✓ Recommended</div>
                    )}
                </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg">
                <p className="text-sm font-semibold text-green-700 flex items-center">
                    <span className="mr-2">💡</span>
                    Save ₹{Math.round(savings).toLocaleString()} with {bestRegime} Regime
                </p>
            </div>
        </div>
    );
};

const TaxSavingsProgress = ({ formData }) => {
    const maxDeductions = 150000 + 25000 + 50000;
    const currentDeductions = formData.deductions.section80C + 
                              formData.deductions.section80D +
                              (formData.deductions.nps || 0);
    const potentialTaxSaved = currentDeductions * 0.3;
    
    const section80C = formData.deductions.section80C;
    const section80D = formData.deductions.section80D;
    const sectionNPS = formData.deductions.nps || 0;
    
    const percent80C = (section80C / maxDeductions) * 100;
    const percent80D = (section80D / maxDeductions) * 100;
    const percentNPS = (sectionNPS / maxDeductions) * 100;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md h-full">
            <h3 className="text-lg font-semibold mb-4">Tax Savings Breakdown</h3>
            
            <div className="w-full bg-gray-200 rounded-full h-6 mb-4 overflow-hidden flex">
                <div 
                    className="bg-blue-500 h-6 transition-all duration-700 flex items-center justify-center"
                    style={{width: `${percent80C}%`}}
                    title="Section 80C"
                >
                    {percent80C > 10 && <span className="text-xs text-white font-bold">80C</span>}
                </div>
                <div 
                    className="bg-green-500 h-6 transition-all duration-700 flex items-center justify-center"
                    style={{width: `${percent80D}%`}}
                    title="Section 80D"
                >
                    {percent80D > 10 && <span className="text-xs text-white font-bold">80D</span>}
                </div>
                <div 
                    className="bg-purple-500 h-6 transition-all duration-700 flex items-center justify-center"
                    style={{width: `${percentNPS}%`}}
                    title="NPS"
                >
                    {percentNPS > 10 && <span className="text-xs text-white font-bold">NPS</span>}
                </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded mr-1"></div>
                    <span>80C: ₹{section80C.toLocaleString()}</span>
                </div>
                <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded mr-1"></div>
                    <span>80D: ₹{section80D.toLocaleString()}</span>
                </div>
                <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded mr-1"></div>
                    <span>NPS: ₹{sectionNPS.toLocaleString()}</span>
                </div>
            </div>
            
            <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">Total Deductions</p>
                <p className="text-2xl font-bold text-green-600">₹{currentDeductions.toLocaleString()}</p>
                <p className="text-xs text-green-600 mt-1">Tax Saved: ₹{Math.round(potentialTaxSaved).toLocaleString()}</p>
            </div>
        </div>
    );
};

const InvestmentRecommendations = ({ formData }) => {
    const remaining80C = Math.max(0, 150000 - formData.deductions.section80C);
    const remaining80D = Math.max(0, 25000 - formData.deductions.section80D);
    const remainingNPS = Math.max(0, 50000 - (formData.deductions.nps || 0));
    
    const recommendations = [];
    if (remaining80C > 0) {
        recommendations.push({
            section: '80C',
            amount: remaining80C,
            suggestion: 'ELSS, PPF, or NSC',
            icon: '📊'
        });
    }
    if (remaining80D > 0) {
        recommendations.push({
            section: '80D',
            amount: remaining80D,
            suggestion: 'Health Insurance',
            icon: '🏥'
        });
    }
    if (remainingNPS > 0) {
        recommendations.push({
            section: '80CCD(1B)',
            amount: remainingNPS,
            suggestion: 'NPS Contribution',
            icon: '💼'
        });
    }

    return (
        <div className="bg-yellow-50 p-6 rounded-2xl shadow-md border border-yellow-200 h-full">
            <h3 className="text-lg font-semibold mb-3">💡 Investment Opportunities</h3>
            {recommendations.length > 0 ? (
                <ul className="space-y-3">
                    {recommendations.map((rec, idx) => (
                        <li key={idx} className="bg-white p-3 rounded-lg">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-medium">
                                        {rec.icon} {rec.suggestion}
                                    </p>
                                    <p className="text-xs text-gray-500">Section {rec.section}</p>
                                </div>
                                <span className="text-sm font-bold text-green-600">
                                    ₹{rec.amount.toLocaleString()}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-gray-600">✅ All deductions maximized!</p>
            )}
        </div>
    );
};

const TaxNewsEngine = ({ formData }) => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchNews = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/getTaxNews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    salary: formData.income.grossSalary,
                    deductions: formData.deductions.section80C
                })
            });
            const data = await response.json();
            setNews(data.news);
        } catch (error) {
            setNews([
                {
                    title: "Budget 2025: New Tax Slabs Announced",
                    summary: "Finance Ministry updates income tax structure for salaried individuals.",
                    date: "Oct 3, 2025",
                    category: "Policy Update",
                    relevance: "high"
                },
                {
                    title: "Section 80C Limit Increase Proposed",
                    summary: "Experts suggest raising deduction limit from ₹1.5L to ₹2L.",
                    date: "Oct 1, 2025",
                    category: "Deductions",
                    relevance: "high"
                },
                {
                    title: "ITR Filing Deadline Extended",
                    summary: "CBDT extends deadline for AY 2024-25 to November 30.",
                    date: "Sep 28, 2025",
                    category: "Deadline",
                    relevance: "medium"
                }
            ]);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const getCategoryColor = (category) => {
        const colors = {
            'Policy Update': 'bg-red-100 text-red-700',
            'Deductions': 'bg-green-100 text-green-700',
            'Deadline': 'bg-orange-100 text-orange-700',
            'Investments': 'bg-blue-100 text-blue-700'
        };
        return colors[category] || 'bg-gray-100 text-gray-700';
    };

    if (loading) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-md h-full">
                <div className="animate-pulse space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center">
                    <span className="mr-2">📰</span>
                    Personalized Tax News
                </h3>
                <button 
                    onClick={fetchNews}
                    className="text-xs text-blue-600 hover:text-blue-800"
                >
                    🔄 Refresh
                </button>
            </div>
            
            <div className="space-y-3 overflow-y-auto flex-1">
                {news.map((article, idx) => (
                    <div key={idx} className="border-l-4 border-blue-500 bg-gray-50 p-4 rounded-r-lg hover:bg-gray-100 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                            <h4 className="text-sm font-semibold text-gray-800 flex-1">{article.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ml-2 ${getCategoryColor(article.category)}`}>
                                {article.category}
                            </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">{article.summary}</p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                            <span>{article.date}</span>
                            {article.relevance === 'high' && (
                                <span className="text-red-600 font-semibold">⚡ High Priority</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PredictiveInvestmentAnalysis = ({ formData }) => {
    const [predictions, setPredictions] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchPredictions = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/predictInvestments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    age: formData.personal.age || 30,
                    salary: formData.income.grossSalary,
                    current_investments: formData.deductions.section80C,
                    risk_appetite: formData.personal.riskAppetite || 'moderate'
                })
            });
            const data = await response.json();
            setPredictions(data.predictions);
        } catch (error) {
            setPredictions({
                recommended_80C: 150000,
                portfolio_mix: { ELSS: 60000, PPF: 50000, NSC: 40000 },
                expected_tax_saving: 67500,
                confidence_score: 0.87
            });
        }
        setLoading(false);
    };

    useEffect(() => {
        if (formData.income.grossSalary > 0) {
            fetchPredictions();
        }
    }, [formData.income.grossSalary]);

    if (loading) {
        return (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl shadow-md">
                <div className="animate-pulse">
                    <div className="h-4 bg-purple-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-purple-200 rounded w-1/2"></div>
                </div>
            </div>
        );
    }

    if (!predictions) return null;

    return (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl shadow-md border border-purple-200 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center">
                    🤖 AI Investment Recommendations
                </h3>
                <button 
                    onClick={fetchPredictions}
                    className="text-xs text-blue-600 hover:text-blue-800"
                >
                    🔄 Refresh
                </button>
            </div>
            
            <div className="bg-white p-4 rounded-lg mb-4">
                <p className="text-2xl font-bold text-purple-600 mb-1">
                    ₹{predictions.expected_tax_saving.toLocaleString()}
                </p>
                <p className="text-xs text-gray-600">Expected Tax Saving</p>
                <p className="text-xs text-purple-600 mt-1">
                    {Math.round(predictions.confidence_score * 100)}% confidence
                </p>
            </div>

            <div className="space-y-3 flex-1">
                <h4 className="text-sm font-semibold text-gray-700">Recommended Portfolio Mix:</h4>
                {Object.entries(predictions.portfolio_mix).map(([type, amount]) => (
                    <div key={type} className="bg-white p-3 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium">{type}</span>
                            <span className="text-sm font-bold">₹{amount.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                                className="bg-purple-500 h-2 rounded-full transition-all duration-700" 
                                style={{width: `${(amount / predictions.recommended_80C) * 100}%`}}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const Dashboard = ({ setCurrentPage, formData }) => {
    const sections = [
        { id: 'pan-verification', title: 'PAN Verification', order: 0 },
        { id: 'personal', title: 'Personal Information', order: 1 },
        { id: 'documents', title: 'Upload Documents', order: 2 },
        { id: 'income', title: 'Income Sources', order: 3 },
        { id: 'deductions', title: 'Tax Deductions', order: 4 },
        { id: 'summary', title: 'Tax Summary', order: 5 },
        { id: 'efile', title: 'E-File', order: 6 }
    ];
    
    const isSectionComplete = (sectionId) => {
        if (sectionId === 'pan-verification' && formData.personal.panVerified) return true;
        if (sectionId === 'personal' && formData.personal.firstName) return true;
        if (sectionId === 'income' && formData.income.grossSalary > 0) return true;
        if (sectionId === 'deductions' && formData.deductions.section80C > 0) return true;
        return false;
    };

    return (
        <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-1">File Your Income Tax Return</h1>
                <p className="text-sm text-gray-600">For Assessment Year 2024-25 (FY 2023-24)</p>
            </div>

            {/* Analytics Section */}
            <div className="space-y-6 mb-8">
                <FilingProgress formData={formData} />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <RegimeComparison formData={formData} />
                    <TaxSavingsProgress formData={formData} />
                    <InvestmentRecommendations formData={formData} />
                    <TaxNewsEngine formData={formData} />
                </div>
                
                <PredictiveInvestmentAnalysis formData={formData} />
            </div>

            {/* Main Sections Grid */}
            <h2 className="text-xl font-bold text-gray-800 mb-4">Complete Your Filing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sections.map(section => (
                    <div 
                        key={section.id} 
                        className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer" 
                        onClick={() => setCurrentPage(section.id)}
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-700">{section.title}</h2>
                            {isSectionComplete(section.id) && <CheckCircleIcon />}
                        </div>
                        <p className="text-gray-500 text-sm mt-2">Click to fill your details</p>
                        <button className="mt-4 text-blue-600 font-semibold hover:text-blue-800 text-sm">
                            {isSectionComplete(section.id) ? 'Edit Details' : 'Start Now'} →
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
