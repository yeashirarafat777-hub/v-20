
import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Faq = () => {
  // FAQ 
  const faqData = [
    {
      id: 1,
      question: "What is Nicepay?",
      answer: "Nicepay is an all-in-one financial management platform designed to simplify payments, automate invoicing, track expenses in real-time, and ensure secure transactions for businesses of all sizes."
    },
    {
      id: 2,
      question: "How does Nicepay work?",
      answer: "Nicepay streamlines your financial operations by integrating various tools into a single platform. You can send invoices, accept payments, monitor expenses, and generate financial reports easily, all from a user-friendly dashboard."
    },
    {
      id: 3,
      question: "Is Nicepay secure?",
      answer: "Yes, security is a top priority for Nicepay. We utilize industry-standard encryption protocols and robust security measures to protect your financial data and transactions. Our platform undergoes regular security audits."
    },
    {
      id: 4,
      question: "Can Nicepay integrate with other accounting software?",
      answer: "Absolutely! Nicepay is designed to be compatible with popular accounting software like QuickBooks, Xero, and more. This allows for seamless data synchronization and simplifies your financial reporting process."
    },
  ];

  const [openFAQ, setOpenFAQ] = useState(faqData[0].id);

  // AOS initialization
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }, []);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className="min-h-screen py-10 lg:py-20 flex items-center justify-center bg-[#f0f0f5]">
      <div className="w-full px-4 mx-auto max-w-7xl">
    
        <div 
          className="p-6 bg-white rounded-lg shadow-xl md:p-8 lg:p-12 lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16"
          data-aos="fade-up"
        >
          
         
          <div className="mb-8 lg:mb-0" data-aos="fade-right" data-aos-delay="200">
            <div className="flex items-center mb-4 text-sm font-medium text-purple-600">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 15H6l7-14v8h5l-7 14v-8z" />
              </svg>
              <span>Frequently asked questions</span>
            </div>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight md:text-4xl lg:text-5xl">
              <span className="text-gray-900">Frequently asked </span>
              <span className="text-purple-600">questions</span>
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-gray-600 md:text-lg">
              Choose a plan that fits your business needs and budget. No hidden fees, no surprises—just straightforward pricing for powerful financial management.
            </p>
          </div>

          
          <div className="space-y-3 md:space-y-4" data-aos="fade-left" data-aos-delay="400">
            {faqData.map((faq, index) => (
              <div 
                key={faq.id} 
                className="overflow-hidden transition-all duration-300 bg-white border border-gray-200 rounded-lg hover:shadow-md"
                data-aos="zoom-in"
                data-aos-delay={600 + (index * 100)}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex items-center justify-between w-full px-4 py-3 text-left rounded-lg md:px-6 md:py-4 focus:outline-none focus:ring-2 focus:ring-purple-200"
                >
                  <span className="pr-4 text-base font-semibold text-gray-800 md:text-lg">
                    {faq.question}
                  </span>
                  <svg
                    className={`flex-shrink-0 w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 ${
                      openFAQ === faq.id ? 'transform rotate-180 text-purple-600' : 'text-purple-400'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {openFAQ === faq.id && (
                  <div 
                    className="px-4 py-3 text-gray-700 border-t border-gray-200 md:px-6 md:py-4 bg-gray-50"
                    data-aos="fade-down"
                    data-aos-duration="500"
                  >
                    <p className="text-sm leading-relaxed md:text-base">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;