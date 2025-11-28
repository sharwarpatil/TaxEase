import React from 'react';

const FAQ = () => {
  const faqs = [
    {
      q: "Who should file an ITR?",
      a: "An individual whose annual income is more than the basic exemption limit of Rs 2.5 lakh should file an ITR. The basic exemption limit for senior citizens (60 years onwards and less than 80 years) is Rs 3 lakh, and for super senior citizens is Rs 5 lakh."
    },
    {
      q: "How can I claim deductions for tax saving?",
      a: "You should file an income tax return to claim tax deductions for tax savings such as ELSS, PPF, NSC investments and for payments such as housing loan repayments, insurance premium and donations."
    },
    {
      q: "I receive my salary income after deduction of TDS. Am I required to file an income tax return?",
      a: "You are required to file an income tax return once your annual income exceeds Rs 2.5 lakh. A deduction of TDS does not replace the requirement to file ITR. While e-filing your ITR, you should furnish the details of your annual income, claim deductions and credit for TDS deducted by your employer."
    },
    {
      q: "How to e-verify my ITR?",
      a: "You can e-verify your ITR within 120 days from the date of filing. You can e-verify using your net banking account or Aadhaar based OTP. A failure to e-verify your ITR can invalidate your ITR filing."
    },
    {
      q: "How to choose a suitable mutual fund for SIP?",
      a: "You should not select a mutual fund for SIP only by considering the past performance of the fund and fund manager. To choose a suitable mutual fund, you also need to check if the fund’s investment objective is in line with your goals. You can also use our SIP calculator to estimate the return on your mutual fund investments."
    }
  ];
  
  return (
    <section style={{ padding: '80px 20px', backgroundColor: '#37474F' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '48px', fontWeight: '700', color: 'white', textAlign: 'center', marginBottom: '60px' }}>
          Frequently Asked Questions
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {faqs.map((faq, idx) => (
            <div key={idx}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: 'white', marginBottom: '15px' }}>
                {faq.q}
              </h3>
              <p style={{ fontSize: '16px', color: '#B0BEC5', lineHeight: '1.7' }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;