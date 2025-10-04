import { SummaryRow } from '../ui/SummaryRow';
import { SparkleIcon } from '../icons/SparkleIcon';
import { formatCurrency } from '../../utils/taxCalculator';

export const TaxSummaryPage = ({ 
    taxSummary, 
    onSave, 
    onBack, 
    isLoading, 
    getSummaryExplanation, 
    summaryExplanation, 
    explanationLoading 
}) => {
    return (
        <div className="p-4 sm:p-8">
            <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Tax Summary</h1>
            <div className="bg-white p-8 rounded-2xl shadow-md">
                {isLoading ? (
                    <div className="flex justify-center items-center h-40">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
                    </div>
                ) : taxSummary ? (
                    <div>
                        <div className="space-y-4">
                            <SummaryRow label="Total Income" value={formatCurrency(taxSummary.total_income)} />
                            <SummaryRow label="Total Deductions" value={formatCurrency(taxSummary.total_deductions)} />
                            <SummaryRow label="Taxable Income" value={formatCurrency(taxSummary.taxable_income)} />
                            <SummaryRow label="Income Tax" value={formatCurrency(taxSummary.income_tax)} />
                            <SummaryRow label="Surcharge" value={formatCurrency(taxSummary.surcharge)} />
                            <SummaryRow label="Health & Education Cess (4%)" value={formatCurrency(taxSummary.cess)} />
                            <SummaryRow label="Total Tax Liability" value={formatCurrency(taxSummary.total_tax)} isTotal={true} />
                            <SummaryRow label="TDS (Tax Deducted at Source)" value={formatCurrency(taxSummary.tds)} />
                            <SummaryRow 
                                label={taxSummary.net_tax_payable >= 0 ? "Net Tax Payable" : "Refund Amount"} 
                                value={formatCurrency(Math.abs(taxSummary.net_tax_payable))} 
                                isTotal={true} 
                                isPayable={taxSummary.net_tax_payable >= 0} 
                            />
                        </div>
                        <div className="mt-8 pt-6 border-t">
                            <button 
                                onClick={getSummaryExplanation} 
                                disabled={explanationLoading} 
                                className="flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-300"
                            >
                                <SparkleIcon/>
                                {explanationLoading ? 'Explaining...' : '✨ Explain This Summary'}
                            </button>
                            {explanationLoading && <div className="text-center mt-4">Breaking it down for you...</div>}
                            {summaryExplanation && (
                                <div className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-lg">
                                    <h3 className="font-bold text-teal-800 mb-2">Simple Explanation:</h3>
                                    <div className="text-teal-700 whitespace-pre-wrap">{summaryExplanation}</div>
                                </div>
                            )}
                        </div>
                        <div className="mt-8 flex justify-end">
                            <button 
                                onClick={() => onSave('efile')} 
                                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
                            >
                                Proceed to E-File
                            </button>
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-600">Please fill income and deduction details to see the summary.</p>
                )}
            </div>
        </div>
    );
};
