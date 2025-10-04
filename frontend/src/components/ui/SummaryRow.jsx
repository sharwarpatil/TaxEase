export const SummaryRow = ({ label, value, isTotal = false, isPayable }) => (
    <div className={`flex justify-between items-center py-3 ${isTotal ? 'border-t-2 border-gray-300 pt-4 font-bold' : 'border-b border-gray-200'}`}>
        <p className="text-gray-600">{label}</p>
        <p className={`${isTotal && isPayable ? 'text-red-600' : (isTotal && !isPayable ? 'text-green-600' : 'text-gray-800')} text-lg font-medium`}>{value}</p>
    </div>
);