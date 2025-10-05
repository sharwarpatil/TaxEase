// ==========================================
// FILE: src/components/FAQSidebar.jsx
// ==========================================
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQSidebar = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    { question: "What is Form 16?", answer: "Form 16 is a certificate issued by your employer showing the tax deducted at source (TDS) from your salary." },
    { question: "From where do I get my Form 16?", answer: "You can get Form 16 from your employer's HR or accounts department, usually available by June 15th each year." },
    { question: "I have got annexure as a different file.", answer: "You can upload the annexure separately. Both the main form and annexure will be processed together." },
    { question: "Can I upload multiple Form 16s at once?", answer: "Yes, if you have switched jobs during the financial year, you can upload multiple Form 16s from different employers." }
  ];

  return (
    <div style={{ width: '350px' }}>
      <div style={{
        backgroundColor: '#2C3E50',
        borderRadius: '12px',
        padding: '20px',
        color: 'white'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '15px' }}>FAQs</h3>
        {faqs.map((faq, index) => (
          <div key={index} style={{ marginBottom: '10px' }}>
            <button
              onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
              style={{
                width: '100%',
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
                textAlign: 'left',
                padding: '12px 0',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '14px',
                borderBottom: '1px solid #445566'
              }}
            >
              <span>{faq.question}</span>
              <ChevronDown 
                size={18} 
                style={{ 
                  transform: expandedFaq === index ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s'
                }} 
              />
            </button>
            {expandedFaq === index && (
              <div style={{ 
                padding: '12px 0', 
                fontSize: '13px', 
                color: '#B0BEC5',
                lineHeight: '1.6'
              }}>
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSidebar;
