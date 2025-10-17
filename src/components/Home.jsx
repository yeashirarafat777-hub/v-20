
import React from "react";

const  Home = () => {
  return (
    <div className="min-h-screen bg-[#f5f1eb] flex flex-col">
      {/* Top Nav */}
      <header className="z-10 flex items-center w-full h-20 px-4 bg-white shadow-sm md:px-8">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/4/40/Just_Eat_Logo.svg"
          alt="Just Eat Logo"
          className="h-8"
        />
      </header>

      {/* Main Section */}
      <main className="flex flex-col-reverse flex-1 md:flex-row">
        {/* Left Side - Content */}
        <section className="flex flex-col justify-center flex-1 px-4 md:pl-32 md:pr-8 md:px-0">
          <div className="w-full max-w-xl mx-auto md:mx-0">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#2B2B2B] mb-4 mt-4 md:mt-0 font-sans text-center md:text-left">
              Order food and more
            </h1>
            <h2 className="text-lg md:text-2xl font-bold text-[#2B2B2B] mb-6 md:mb-8 font-sans text-center md:text-left">
              Restaurants and grocery stores delivering near you
            </h2>

            {/* Search Bar */}
            <form className="flex flex-col items-center w-full max-w-2xl overflow-hidden bg-white border border-gray-300 rounded-full shadow-sm md:flex-row">
              <input
                type="text"
                placeholder="Full address"
                className="w-full px-6 py-4 text-base text-gray-800 placeholder-gray-400 rounded-full md:text-lg focus:outline-none"
                required
              />
              <button
                type="submit"
                className="w-full md:w-auto bg-[#ff8000] hover:bg-[#e66f00] text-white font-bold text-base md:text-lg px-6 md:px-8 py-3 md:py-3 rounded-full transition-all md:border-l md:border-gray-300 mt-2 md:mt-0"
                style={{ marginRight: "4px" }}
              >
                Search
              </button>
            </form>
          </div>
        </section>

        {/* Right Side - Image */}
        <section className="relative flex items-center justify-center w-full h-64 md:h-auto md:flex-1 md:overflow-hidden">
          {/* Orange background with slant - hidden on mobile */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background: "#ff8000",
              transform: "skewX(-15deg)",
              right: "-10%",
              left: "10%",
              zIndex: 1,
            }}
          ></div>

          {/* Mobile background - simple orange */}
          <div className="absolute inset-0 bg-[#ff8000] md:hidden"></div>

          {/* Full-cover image */}
          <img
            src="https://i.pinimg.com/736x/c9/bb/2e/c9bb2ea45e352a44b37d49ec3cc25685.jpg"
            alt="Food Banner"
            className="absolute inset-0 object-cover w-full h-full md:object-cover"
            style={{
              transform: "skewX(-15deg)",
              right: "-10%",
              left: "10%",
              zIndex: 2,
              opacity: 0.95,
            }}
          />
        </section>
      </main>
    </div>
  );
};

export default Home;