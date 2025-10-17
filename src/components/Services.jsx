import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const WhyChooseUs = () => {
  // AOS (Animate on Scroll) 
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
    });
  }, []);

  
  const benefits = [
    {
      id: 1,
      title: "Extra Discounts",
      description: "Get your special discount by using our reservation",
      
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-percent"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>
      ),
      link: "/special-benefit/extra-discounts"
    },
    {
      id: 2,
      title: "Come and Eat",
      description: "Get your own table quickly & without waiting in line",
      
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-utensils"><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"></path><path d="M15 9l-3-3-3 3"></path><path d="M12 6v12"></path></svg>
      ),
      link: "/special-benefit/come-and-eat"
    },
    {
      id: 3,
      title: "No Extra Fee",
      description: "Get tax free if you want to order food and make a reservation",
      
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-dollar-sign"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
      ),
      link: "/special-benefit/no-extra-fee"
    },
    {
      id: 4,
      title: "Guaranteed Cleanliness",
      description: "We ensure the cleanliness of the place as well as the food",
      
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
      ),
      link: "/special-benefit/guaranteed-cleanliness"
    }
  ];

  return (
    <section className="px-4 py-12 bg-gray-50">
      <div className="container mx-auto">
      
        <h2 className="mb-12 text-3xl font-bold text-center text-gray-800 md:text-4xl" data-aos="fade-up">
          Why Should Choose Us?
        </h2>
        
       
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div 
              key={benefit.id}
              className="flex flex-col h-full overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-2xl hover:shadow-2xl hover:-translate-y-1"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
            
              <div className="flex flex-col items-center flex-grow p-8 text-center">
                
                <div className="flex items-center justify-center w-20 h-20 mb-5 bg-orange-100 rounded-full">
                   <div className="text-orange-500">
                     {benefit.icon}
                   </div>
                </div>
             
                <h3 className="text-xl font-bold text-gray-800">{benefit.title}</h3>
               
                <p className="mt-2 text-gray-600">{benefit.description}</p>
              </div>
             
              <div className="mt-auto border-t border-gray-200">
                <a href={benefit.link} className="flex items-center justify-center block w-full py-4 font-semibold text-center text-gray-800 transition-colors duration-300 hover:bg-gray-50 group">
                  View Details
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;