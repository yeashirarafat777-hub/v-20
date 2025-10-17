import React from "react";

const Testimonial = () => {
  return (
    <section id="testimonials" className="py-16 bg-body-color">
      <div className="container px-4 mx-auto">
        <h1 className="mt-16 font-bold text-center text-h1 md:text-biggest lg:text-3xl text-first-color font-body mb-mb-4">
          Testimonials
          <div className="w-24 h-1 mx-auto mt-3 bg-first-color"></div>
        </h1>
        
        <div className="flex flex-col items-center justify-center my-12 lg:flex-row lg:items-stretch lg:justify-around gap-mb-4 lg:gap-6 lg:my-16">
          {/* Testimonial 1 */}
          <div className="relative w-full max-w-xs transition-all duration-300 border-t-4 border-b-4 shadow-lg bg-container-color lg:w-1/4 h-80 rounded-2xl border-first-color hover:scale-105 hover:shadow-xl lg:hover:scale-110">
            <img 
              className="absolute object-cover w-20 h-20 transform -translate-x-1/2 border-4 border-gray-200 rounded-full -top-10 left-1/2" 
              src="https://i.pinimg.com/736x/2d/6b/19/2d6b1972088d8638e1d51fdd35c6c2e2.jpg" 
              alt="Rakib" 
            />
            <h1 className="mt-24 font-semibold text-center text-h3 text-title-color font-body">Rakib</h1>
            <p className="p-6 leading-relaxed text-center text-small text-text-color font-body line-clamp-5">
              The Food we had enjoyed at the time of dinner. It was really
              delicious taste with great quality, everything had unique taste
              which we had ordered, nice arrangement and services from the staff
              while eating.
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="relative w-full max-w-xs transition-all duration-300 border-t-4 border-b-4 shadow-lg bg-container-color lg:w-1/4 h-80 rounded-2xl border-first-color hover:scale-105 hover:shadow-xl lg:hover:scale-110">
            <img 
              className="absolute object-cover w-20 h-20 transform -translate-x-1/2 border-4 border-gray-200 rounded-full -top-10 left-1/2" 
              src="https://i.pinimg.com/1200x/52/09/e8/5209e879917ed469f43760be6f41c2c2.jpg" 
              alt="Santo" 
            />
            <h1 className="mt-24 font-semibold text-center text-h3 text-title-color font-body">Santo</h1>
            <p className="p-6 leading-relaxed text-center text-small text-text-color font-body line-clamp-5">
              Although we didn't go into the onsite restaurant, we ordered some
              food a few times and it was delicious. The lobby were nice and
              open, good place to relax and meet friends.
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="relative w-full max-w-xs transition-all duration-300 border-t-4 border-b-4 shadow-lg bg-container-color lg:w-1/4 h-80 rounded-2xl border-first-color hover:scale-105 hover:shadow-xl lg:hover:scale-110">
            <img 
              className="absolute object-cover w-20 h-20 transform -translate-x-1/2 border-4 border-gray-200 rounded-full -top-10 left-1/2" 
              src="https://i.pinimg.com/736x/82/7c/86/827c868cd65c34a37d1f89bab4e9cc57.jpg" 
              alt="Khalid" 
            />
            <h1 className="mt-24 font-semibold text-center text-h3 text-title-color font-body">Khalid</h1>
            <p className="p-6 leading-relaxed text-center text-small text-text-color font-body line-clamp-5">
              The food was fresh, properly prepared and a great value for the
              price. We highly recommend it. The breakfast buffet on Sunday was
              equally as good.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;