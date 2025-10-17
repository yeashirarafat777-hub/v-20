// Reservation.jsx
import { useEffect } from 'react';

const Reservation = () => {
  useEffect(() => {
    // Load AOS animation library
    const loadAOS = () => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/aos@2.3.1/dist/aos.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/aos@2.3.1/dist/aos.js';
      script.onload = () => {
        if (window.AOS) {
          window.AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
          });
        }
      };
      document.body.appendChild(script);
    };

    loadAOS();

    return () => {
      // Cleanup if needed
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted');
  };

  return (
    <section className="py-8 md:py-12">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2">
          {/* Left: Image + Play Button (Video Link) */}
          <div className="relative h-full" data-aos="fade-right">
            <img 
              src="https://picsum.photos/id/229/900/700" 
              alt="Restaurant Couple" 
              className="object-cover w-full h-full"
            />
            
            {/* Play Button */}
            <a 
              href="https://youtu.be/your-video-link" 
              target="_blank"
              rel="noopener noreferrer"
              className="absolute flex items-center justify-center w-16 h-16 text-black transition-colors -translate-x-1/2 -translate-y-1/2 bg-orange-500 rounded-full top-1/2 left-1/2 hover:bg-orange-600"
            >
              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </a>
          </div>

          {/* Right: Reservation Form (Dark Navy Background) */}
          <div className="bg-[#121c33] p-8 md:p-10">
            {/* Section Header */}
            <div className="flex items-center mb-4" data-aos="fade-left">
              <span className="text-sm font-medium text-orange-500">Reservation</span>
              <span className="w-12 h-px ml-3 bg-orange-500"></span>
            </div>

            <h2 
              className="mb-8 text-2xl font-bold text-white md:text-3xl" 
              data-aos="fade-left" 
              data-aos-delay="100"
            >
              Book A Table Online
            </h2>

            {/* Reservation Form */}
            <form className="space-y-4" onSubmit={handleSubmit} data-aos="fade-left" data-aos-delay="200">
              {/* Row 1: Name + Email */}
              <div className="grid gap-4 md:grid-cols-2">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 bg-white placeholder:text-gray-400 focus:outline-none"
                  required
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full px-4 py-3 bg-white placeholder:text-gray-400 focus:outline-none"
                  required
                />
              </div>

              {/* Row 2: Date & Time + No of People */}
              <div className="grid gap-4 md:grid-cols-2">
                <input 
                  type="datetime-local" 
                  className="w-full px-4 py-3 bg-white placeholder:text-gray-400 focus:outline-none"
                  required
                />
                
                {/* No of People Dropdown */}
                <div className="relative">
                  <select 
                    className="w-full px-4 py-3 bg-white appearance-none focus:outline-none"
                    required
                  >
                    <option value="">Select People</option>
                    <option value="1">People 1</option>
                    <option value="2">People 2</option>
                    <option value="3">People 3</option>
                    <option value="4">People 4+</option>
                  </select>
                  {/* Custom Dropdown Arrow */}
                  <svg 
                    className="absolute w-4 h-4 text-gray-400 -translate-y-1/2 pointer-events-none right-4 top-1/2" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Special Request */}
              <textarea 
                placeholder="Special Request" 
                rows="3" 
                className="w-full px-4 py-3 bg-white resize-none placeholder:text-gray-400 focus:outline-none"
              ></textarea>

              {/* Book Now Button */}
              <button 
                type="submit" 
                className="w-full py-3 font-medium text-white transition-colors bg-orange-500 hover:bg-orange-600"
              >
                BOOK NOW
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;