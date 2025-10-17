import React, { useEffect } from 'react';

const Banner = () => {
  useEffect(() => {
    // AOS initialization -
    import('aos').then((AOS) => {
      AOS.default.init({
        duration: 1000,
        once: true,
        offset: 100,
      });
    });

    // Lenis initialization -
    if (typeof window !== 'undefined') {
      import('lenis').then((LenisModule) => {
        const Lenis = LenisModule.default;
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
          lenis.destroy();
        };
      });
    }
  }, []);

  return (
    <div id="banner" className="relative">
      {/* Big Sale Section - Compact Height */}
      <div className="relative bg-gradient-to-r from-yellow-400 to-yellow-600 min-h-[400px] flex items-center justify-center overflow-hidden">
      
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        
       
        <div className="relative z-10 grid items-center max-w-4xl grid-cols-1 gap-6 px-4 py-8 mx-auto lg:grid-cols-2">
          
          {/* Left Side - Text Content */}
          <div className="space-y-4 text-center lg:text-left" data-aos="fade-right">
            <h1 className="text-4xl font-black tracking-wide text-white uppercase sm:text-5xl lg:text-6xl">
              BIG SALE
            </h1>
            
            <p className="max-w-2xl text-base text-white sm:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras et sodales mauris, id pellentesque ante
            </p>

            {/* Discount Badge */}
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start" data-aos="zoom-in" data-aos-delay="200">
              <div className="px-4 py-2 text-yellow-600 transform bg-white rounded-lg shadow-xl -rotate-6">
                <span className="text-3xl font-black sm:text-4xl">70%</span>
                <span className="block text-base font-bold sm:text-lg">DISCOUNT</span>
              </div>
              
              <div className="px-4 py-2 text-white transform bg-black rounded-lg shadow-xl rotate-3">
                <span className="block text-xl font-black sm:text-2xl">ALL MONTH</span>
              </div>
            </div>

            <p className="max-w-xl text-xs text-white sm:text-sm" data-aos="fade-up" data-aos-delay="400">
              pretium porta. Praesent quis fermentum ligula, quis fermentum ligula, sequenatis augue
            </p>
          </div>

          {/* Right Side - Compact Order Form */}
          <div 
            className="max-w-md p-4 mx-auto transition-transform duration-300 transform bg-white shadow-xl bg-opacity-95 rounded-xl sm:p-6 hover:scale-105"
            data-aos="fade-left" 
            data-aos-delay="300"
          >
            <div className="mb-4 text-center">
              <h3 className="text-xl font-bold text-gray-800 sm:text-2xl">
                Get Your <span className="text-yellow-600">Favorite</span> Food
              </h3>
              <p className="mt-1 text-sm text-gray-600">Order now with 70% discount!</p>
            </div>
            
            <div className="space-y-3">
              <input
                className="w-full p-3 text-sm text-gray-800 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder:font-medium"
                type="text"
                placeholder="Your Favorite Food"
                data-aos="fade-up"
                data-aos-delay="500"
              />
              <button 
                className="w-full px-4 py-3 text-sm font-bold text-white transition-all duration-300 transform bg-yellow-500 rounded-lg hover:bg-yellow-600 hover:scale-105 hover:shadow-lg sm:text-base"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                Order Now - 70% OFF
              </button>
            </div>
            
            <div className="mt-3 text-center">
              <p className="text-xs text-gray-500">Limited time offer. Hurry up!</p>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div 
          className="absolute top-0 left-0 w-24 h-24 -translate-x-12 -translate-y-12 bg-white rounded-full bg-opacity-10"
          data-aos="fade-down-right"
        ></div>
        <div 
          className="absolute bottom-0 right-0 w-32 h-32 translate-x-16 translate-y-16 bg-white rounded-full bg-opacity-10"
          data-aos="fade-up-left"
        ></div>
      </div>
    </div>
  );
};

export default Banner;