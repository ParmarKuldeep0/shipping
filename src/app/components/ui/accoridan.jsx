'use client'
import React, { useState } from "react";
import '../../styles/faq.css'

const FAQAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
   {
  question: "How long does shipping usually take?",
  answer: "Transit times vary depending on the origin, destination, and mode of transport. Domestic shipments typically take 2–5 days, while international shipping can range from 1–4 weeks. We provide estimated delivery schedules upfront for full transparency."
},
{
  question: "Do you handle customs clearance?",
  answer: "Yes, we provide complete customs brokerage services, including documentation, compliance checks, and duties/taxes handling, to ensure your cargo clears borders smoothly without delays."
},
{
  question: "How can I track my shipment?",
  answer: "We provide real-time tracking for all shipments via our online portal and updates through email/SMS. You’ll always know where your cargo is and when it will arrive."
},
{
  question: "What types of cargo do you specialize in?",
  answer: "We handle a wide range of shipments including containerized goods, bulk cargo, project cargo, perishables, and hazardous materials. Our team tailors solutions to fit your cargo type and industry requirements."
}

  ];

  return (
    <div className="faq-container">
      <h2 style={{ fontFamily: "Bruno Ace SC" }}>Frequently Asked Questions</h2>
      <p className="faq-subtitle">Find answers to common questions about our services and processes</p>
      
      <div className="faq-accordion">
        {faqData.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
          >
            <button 
              className="faq-question"
              onClick={() => toggleAccordion(index)}
              aria-expanded={activeIndex === index}
            >
              <span>{faq.question}</span>
              <svg 
                className="accordion-icon" 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 448 512"
                aria-hidden="true"
              >
                <path d="M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
              </svg>
            </button>
            
            <div 
              className="faq-answer-container"
              aria-hidden={activeIndex !== index}
            >
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
      
      `}</style>
    </div>
  );
};

export default FAQAccordion;