import { useState } from 'react';
import { CheckCircleIcon } from '../icons/CheckCircleIcon';

export const EFilePage = ({ onBack, onFile }) => {
    const [isFiled, setIsFiled] = useState(false);

    const handleFile = () => {
        setIsFiled(true);
        onFile();
    };
    
    return (
        <div className="p-4 sm:p-8">
            <button onClick={onBack} className="text-blue-600 mb-6">&larr; Back to Dashboard</button>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">E-File Your Return</h1>
            <div className="bg-white p-8 rounded-2xl shadow-md text-center">
                {!isFiled ? (
                    <>
                        <p className="text-gray-700 text-lg mb-6">You are ready to file your Income Tax Return.</p>
                        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md text-left mb-8">
                            <p className="font-bold">Disclaimer</p>
                            <p>This is a demonstration. Clicking 'E-File Now' will simulate the filing process. No data will be sent to the Income Tax Department.</p>
                        </div>
                        <button 
                            onClick={handleFile} 
                            className="px-8 py-3 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-700 transition-colors"
                        >
                            E-File Now
                        </button>
                    </>
                ) : (
                    <>
                        <div className="flex justify-center">
                            <CheckCircleIcon />
                        </div>
                        <h2 className="text-2xl font-bold text-green-600 mt-4">Return Filed Successfully!</h2>
                        <p className="text-gray-700 mt-2">
                            Your acknowledgement number is <span className="font-mono bg-gray-200 p-1 rounded">ACK2024250012345</span>.
                        </p>
                        <p className="text-gray-600 mt-4">Please complete e-verification within 30 days.</p>
                        <button 
                            onClick={onBack} 
                            className="mt-8 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
                        >
                            Back to Dashboard
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};