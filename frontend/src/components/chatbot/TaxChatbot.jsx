// import { useState, useRef, useEffect } from 'react';

// export const TaxChatbot = ({ isOpen, onClose, formData }) => {
//     const [messages, setMessages] = useState([
//         {
//             role: 'assistant',
//             content: "Hi! I'm your AI Tax Assistant. I can help you with tax-related questions, filing guidance, and understand your tax situation. How can I help you today?"
//         }
//     ]);
//     const [inputMessage, setInputMessage] = useState('');
//     const [isLoading, setIsLoading] = useState(false);
//     const messagesEndRef = useRef(null);
//     const chatContainerRef = useRef(null);

//     const scrollToBottom = () => {
//         messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//     };

//     useEffect(() => {
//         scrollToBottom();
//     }, [messages]);

//     // Suggested questions for quick interaction
//     const suggestedQuestions = [
//         "What are the tax slabs for this year?",
//         "How can I save more tax?",
//         "What is Section 80C?",
//         "When is the ITR filing deadline?"
//     ];

//     const sendMessageToGemini = async (userMessage) => {
//         setIsLoading(true);

//         try {
//             // Prepare context from form data
//             const contextInfo = `
// User's Tax Profile:
// - Income: Salary ₹${formData.income.grossSalary}
// - Deductions claimed: 80C - ₹${formData.deductions.section80C}, 80D - ₹${formData.deductions.section80D}
// - Name: ${formData.personal.firstName} ${formData.personal.lastName}
// `;

//             // IMPORTANT: Replace with your actual Gemini API key
//             const API_KEY = 'AIzaSyDYbCwaoqXj4v-4xjrSBSsvA2mo63TLxf0';
//             const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

//             const response = await fetch(API_URL, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     contents: [{
//                         parts: [{
//                             text: `You are a helpful Indian tax assistant. ${contextInfo}\n\nUser question: ${userMessage}\n\nProvide a clear, concise answer focused on Indian tax laws and ITR filing.`
//                         }]
//                     }],
//                     generationConfig: {
//                         temperature: 0.7,
//                         maxOutputTokens: 500,
//                     }
//                 })
//             });

//             const data = await response.json();
            
//             if (data.candidates && data.candidates[0]) {
//                 const aiResponse = data.candidates[0].content.parts[0].text;
//                 setMessages(prev => [...prev, {
//                     role: 'assistant',
//                     content: aiResponse
//                 }]);
//             } else {
//                 throw new Error('Invalid response from API');
//             }
//         } catch (error) {
//             console.error('Error calling Gemini API:', error);
//             setMessages(prev => [...prev, {
//                 role: 'assistant',
//                 content: "I'm sorry, I encountered an error. Please make sure you've added your Gemini API key. You can get one from https://makersuite.google.com/app/apikey"
//             }]);
//         }

//         setIsLoading(false);
//     };

//     const handleSendMessage = async (messageText = inputMessage) => {
//         if (!messageText.trim()) return;

//         // Add user message
//         setMessages(prev => [...prev, {
//             role: 'user',
//             content: messageText
//         }]);
//         setInputMessage('');

//         // Send to Gemini API
//         await sendMessageToGemini(messageText);
//     };

//     const handleSuggestedQuestion = (question) => {
//         handleSendMessage(question);
//     };

//     if (!isOpen) return null;

//     return (
//         <>
//             {/* Backdrop */}
//             <div 
//                 className="fixed inset-0 bg-transparent bg-opacity-50 z-40 transition-opacity"
//                 onClick={onClose}
//             />

//             {/* Chatbot Window */}
//             <div className="fixed bottom-0 right-0 sm:bottom-4 sm:right-4 w-full sm:w-96 h-[600px] sm:h-[600px] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col">
//                 {/* Header */}
//                 <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 sm:rounded-t-2xl flex items-center justify-between">
//                     <div className="flex items-center">
//                         <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
//                             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="text-blue-600" viewBox="0 0 16 16">
//                                 <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
//                                 <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286zm1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94z"/>
//                             </svg>
//                         </div>
//                         <div>
//                             <h3 className="font-bold text-lg">Tax Assistant</h3>
//                             <p className="text-xs text-blue-100">Powered by Gemini AI</p>
//                         </div>
//                     </div>
//                     <button 
//                         onClick={onClose}
//                         className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
//                     >
//                         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
//                             <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
//                         </svg>
//                     </button>
//                 </div>

//                 {/* Messages Container */}
//                 <div 
//                     ref={chatContainerRef}
//                     className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
//                 >
//                     {messages.map((message, index) => (
//                         <div
//                             key={index}
//                             className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
//                         >
//                             <div
//                                 className={`max-w-[80%] rounded-2xl px-4 py-2 ${
//                                     message.role === 'user'
//                                         ? 'bg-blue-600 text-white'
//                                         : 'bg-white text-gray-800 shadow-sm border border-gray-200'
//                                 }`}
//                             >
//                                 <p className="text-sm whitespace-pre-wrap">{message.content}</p>
//                             </div>
//                         </div>
//                     ))}

//                     {isLoading && (
//                         <div className="flex justify-start">
//                             <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200">
//                                 <div className="flex space-x-2">
//                                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
//                                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
//                                     <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     <div ref={messagesEndRef} />
//                 </div>

//                 {/* Suggested Questions (only show at start) */}
//                 {messages.length === 1 && (
//                     <div className="px-4 py-2 bg-white border-t border-gray-200">
//                         <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
//                         <div className="flex flex-wrap gap-2">
//                             {suggestedQuestions.map((question, index) => (
//                                 <button
//                                     key={index}
//                                     onClick={() => handleSuggestedQuestion(question)}
//                                     className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
//                                 >
//                                     {question}
//                                 </button>
//                             ))}
//                         </div>
//                     </div>
//                 )}

//                 {/* Input Area */}
//                 <div className="p-4 bg-white border-t border-gray-200 sm:rounded-b-2xl">
//                     <div className="flex items-center space-x-2">
//                         <input
//                             type="text"
//                             value={inputMessage}
//                             onChange={(e) => setInputMessage(e.target.value)}
//                             onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
//                             placeholder="Ask about taxes, deductions, filing..."
//                             className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                             disabled={isLoading}
//                         />
//                         <button
//                             onClick={() => handleSendMessage()}
//                             disabled={isLoading || !inputMessage.trim()}
//                             className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
//                         >
//                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
//                                 <path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471-.47 1.178Z"/>
//                             </svg>
//                         </button>
//                     </div>
//                     <p className="text-xs text-gray-500 mt-2 text-center">
//                         AI responses may not always be accurate. Verify important information.
//                     </p>
//                 </div>
//             </div>
//         </>
//     );
// };
import { useState, useRef, useEffect } from 'react';

export const TaxChatbot = ({ isOpen, onClose, formData }) => {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hi! I'm your AI Tax Assistant. I can help you with tax-related questions, filing guidance, and understand your tax situation. How can I help you today?"
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const chatContainerRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Suggested questions for quick interaction
    const suggestedQuestions = [
        "What are the tax slabs for this year?",
        "How can I save more tax?",
        "What is Section 80C?",
        "When is the ITR filing deadline?"
    ];

    const sendMessageToGemini = async (currentMessages) => {
        setIsLoading(true);

        // Map roles for the API: 'assistant' -> 'model'
        const apiContents = currentMessages.map(msg => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }]
        }));

        try {
            // System instruction to define the chatbot's persona and context
            const systemInstruction = {
                role: "system",
                parts: [{
                    text: `You are a helpful and friendly Indian tax assistant. Provide clear, concise, and accurate answers focused on Indian tax laws and ITR filing. Be conversational.
                    Here is the user's tax profile for context, but do not mention it unless the user asks a question related to their specific data.
                    - Name: ${formData.personal.firstName} ${formData.personal.lastName}
                    - Income: Salary ₹${formData.income.grossSalary}
                    - Deductions claimed: 80C - ₹${formData.deductions.section80C}, 80D - ₹${formData.deductions.section80D}`
                }]
            };
            
            // IMPORTANT: The API key is left empty here.
            // The execution environment will automatically provide the key.
            const API_KEY = 'AIzaSyDYbCwaoqXj4v-4xjrSBSsvA2mo63TLxf0';
            const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;

            const payload = {
                contents: apiContents,
                systemInstruction: systemInstruction,
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 500,
                }
            };

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorDetails = await response.text();
                throw new Error(`API request failed with status ${response.status}: ${errorDetails}`);
            }

            const data = await response.json();

            if (data.candidates && data.candidates[0]) {
                const aiResponse = data.candidates[0].content.parts[0].text;
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: aiResponse
                }]);
            } else {
                console.error('Invalid response structure from API:', data);
                throw new Error('Invalid response from API');
            }
        } catch (error) {
            console.error('Error calling Gemini API:', error);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: "I'm sorry, I encountered an error. Please check the console for details or try again later."
            }]);
        }

        setIsLoading(false);
    };

    const handleSendMessage = async (messageText = inputMessage) => {
        if (!messageText.trim() || isLoading) return;

        const newUserMessage = { role: 'user', content: messageText };
        const updatedMessages = [...messages, newUserMessage];

        setMessages(updatedMessages);
        setInputMessage('');

        // Send the complete, updated history to the API
        await sendMessageToGemini(updatedMessages);
    };

    const handleSuggestedQuestion = (question) => {
        handleSendMessage(question);
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-transparent bg-opacity-50 z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Chatbot Window */}
            <div className="fixed bottom-0 right-0 sm:bottom-4 sm:right-4 w-full sm:w-96 h-[90vh] sm:h-[600px] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col font-sans">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 sm:rounded-t-2xl flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="text-blue-600 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Tax Assistant</h3>
                            <p className="text-xs text-blue-100">Powered by Gemini AI</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
                        </svg>
                    </button>
                </div>

                {/* Messages Container */}
                <div
                    ref={chatContainerRef}
                    className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
                >
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${message.role === 'user'
                                        ? 'bg-blue-600 text-white rounded-br-lg'
                                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-lg'
                                    }`}
                            >
                                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200">
                                <div className="flex items-center justify-center space-x-1">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Suggested Questions (only show at start) */}
                {messages.length === 1 && !isLoading && (
                    <div className="px-4 py-2 bg-white border-t border-gray-200">
                        <p className="text-xs text-gray-600 mb-2">Try one of these:</p>
                        <div className="flex flex-wrap gap-2">
                            {suggestedQuestions.map((question, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleSuggestedQuestion(question)}
                                    className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
                                >
                                    {question}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-gray-200 sm:rounded-b-2xl">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Ask about taxes, deductions..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            disabled={isLoading}
                        />
                        <button
                            onClick={() => handleSendMessage()}
                            disabled={isLoading || !inputMessage.trim()}
                            className="bg-blue-600 text-white p-2.5 rounded-full hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex-shrink-0"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083l6-15Zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471-.47 1.178Z" />
                            </svg>
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                        AI-generated content. Please verify important information.
                    </p>
                </div>
            </div>
        </>
    );
};