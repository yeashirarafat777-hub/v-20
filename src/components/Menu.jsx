import React, { useState, useEffect } from 'react';

export const data = [
  {
    id: 1,
    name: 'Double Cheeseburger',
    category: 'burger',
    image:
      'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2Vyc3xlbnwwfHwwfHw%3D&auto=format&fit=crop&w=1400&q=60',
    price: '৳ 450',
  },
  {
    id: 2,
    name: 'Bacon Cheeseburger',
    category: 'burger',
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fGJ1cmdlcnN8ZW58MHx8MHx8&auto=format&fit=crop&w=1400&q=60',
    price: '৳ 320',
  },
  {
    id: 3,
    name: 'Mushroom Burger',
    category: 'burger',
    image:
      'https://images.unsplash.com/photo-1608767221051-2b9d18f35a2f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTV8fGJ1cmdlcnN8ZW58MHx8MHx8&auto=format&fit=crop&w=1400&q=60',
    price: '৳ 380',
  },
  {
    id: 4,
    name: 'Loaded Burger',
    category: 'burger',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8YnVyZ2Vyc3xlbnwwfHwwfHw%3D&auto=format&fit=crop&w=1400&q=60',
    price: '৳ 550',
  },
  {
    id: 5,
    name: 'Feta & Spinach',
    category: 'pizza',
    image:
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OHx8cGl6emF8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 650',
  },
  {
    id: 6,
    name: 'Supreme Pizza',
    category: 'pizza',
    image:
      'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8N3x8cGl6emF8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 850',
  },
  {
    id: 7,
    name: 'Meat Lovers',
    category: 'pizza',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fHBpenphfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=800&q=60',
    price: '৳ 950',
  },
  {
    id: 8,
    name: 'Cheese Pizza',
    category: 'pizza',
    image:
      'https://images.unsplash.com/photo-1548369937-47519962c11a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OXx8Y2hlZXNlJTIwcGl6emF8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 500',
  },
  {
    id: 9,
    name: 'Kale Salad',
    category: 'salad',
    image:
      'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8c2FsYWQlMjBjZWFzYXJ8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 280',
  },
  {
    id: 10,
    name: 'Caesar Salad',
    category: 'salad',
    image:
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8c2FsYWQlMjBjZWFzYXJ8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 350',
  },
  {
    id: 11,
    name: 'Loaded Salad',
    category: 'salad',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8c2FsYWR8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 420',
  },
  {
    id: 12,
    name: 'Fruit Salad',
    category: 'salad',
    image:
      'https://images.unsplash.com/photo-1564093497595-593b96d80180?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8ZnJ1aXQlMjBzYWxhZHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=800&q=60',
    price: '৳ 220',
  },
  {
    id: 13,
    name: 'Chicken Wings',
    category: 'chicken',
    image:
      'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8Y2hpY2tlbiUyMGZvb2R8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 480',
  },
  {
    id: 14,
    name: 'Baked Chicken',
    category: 'chicken',
    image:
      'https://images.unsplash.com/photo-1594221708779-94832f4320d1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8Y2hpY2tlbiUyMGZvb2R8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60',
    price: '৳ 680',
  },
  {
    id: 15,
    name: 'Chicken Tenders',
    category: 'chicken',
    image:
      'https://images.unsplash.com/photo-1562967914-608f82629710?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fGNoaWNrZW4lMjBmb29kfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=800&q=60',
    price: '৳ 320',
  },
  {
    id: 16,
    name: 'Chicken Kabob',
    category: 'chicken',
    image:
      'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTN8fGNoaWNrZW4lMjBmb29kfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=800&q=60',
    price: '৳ 550',
  },
];

export const categories = [
  {
    id: 1,
    name: 'Fast Food',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/FastFood_BrowseHome@3x.png',
  },
  {
    id: 2,
    name: 'Pizza',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/Pizza_BrowseHome@3x.png',
  },
  {
    id: 3,
    name: 'Wings',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/Wings_BrowseHome@3x.png',
  },
  {
    id: 4,
    name: 'Indian',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/Indian_BrowseHome@3x.png',
  },
  {
    id: 5,
    name: 'Latest Deals',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/Deals_BrowseHome@3x.png',
  },
  {
    id: 6,
    name: 'Restaurant Rewards',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/RestoRewards_BrowseHome@3x.png',
  },
  {
    id: 7,
    name: 'Best Overall',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/TopEats_Browse%20Home@3x.png',
  },
  {
    id: 8,
    name: 'Shipped Free',
    image:
      'https://duyt4h9nfnj50.cloudfront.net/new_search_home_eats_icon/Placeholder_Plates@3x.png',
  },
];

const Menu = () => {
  const [foods, setFoods] = useState(data);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [displayedFoods, setDisplayedFoods] = useState([]);

  // Initialize displayed foods - show 8 initially
  useEffect(() => {
    setDisplayedFoods(showAll ? foods : foods.slice(0, 8));
  }, [foods, showAll]);

  // Filter Type burgers/pizza/etc
  const filterType = (category) => {
    setActiveFilter(category);
    setShowAll(false);
    setFoods(
      data.filter((item) => {
        return item.category === category;
      })
    );
  };

  // Filter by price range in BDT
  const filterPrice = (priceRange) => {
    setActiveFilter(priceRange);
    setShowAll(false);
    setFoods(
      data.filter((item) => {
        const price = parseInt(item.price.replace('৳ ', '').replace(',', ''));
        switch (priceRange) {
          case 'low':
            return price <= 300;
          case 'medium':
            return price > 300 && price <= 600;
          case 'high':
            return price > 600 && price <= 900;
          case 'premium':
            return price > 900;
          default:
            return true;
        }
      })
    );
  };

  // Reset to all foods
  const resetFilter = () => {
    setActiveFilter('all');
    setShowAll(false);
    setFoods(data);
  };

  // Toggle show all items
  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  // Add to cart function with Lenis scroll prevention
  const addToCart = (item, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Add your cart logic here
    console.log('Added to cart:', item);
    
    // Show success animation
    const button = e.target;
    button.classList.add('bg-green-500');
    setTimeout(() => {
      button.classList.remove('bg-green-500');
    }, 500);
  };

  return (
    <section id="menu" className="max-w-[1200px] m-auto px-4 py-12">
      {/* Header with AOS animation */}
      <h1 
        className="mb-8 text-4xl font-bold text-center text-yellow-600"
        data-aos="fade-down"
        data-aos-delay="100"
      >
        OUR MENU
      </h1>

      {/* Category Boxes with AOS animations */}
      <div 
        className="grid grid-cols-2 gap-3 mb-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {categories.map((category, index) => (
          <div
            key={category.id}
            className="flex flex-col items-center justify-center p-3 transition-all duration-300 bg-white rounded-lg shadow-md cursor-pointer hover:shadow-lg hover:scale-105"
            data-aos="zoom-in"
            data-aos-delay={300 + (index * 50)}
            onClick={() => filterType(category.name.toLowerCase())}
          >
            <img
              src={category.image}
              alt={category.name}
              className="object-contain w-12 h-12 mb-2 transition-transform duration-300 sm:w-14 sm:h-14 hover:scale-110"
            />
            <p className="text-xs font-semibold text-center text-gray-700 sm:text-sm">
              {category.name}
            </p>
          </div>
        ))}
      </div>

      {/* Filter Row with AOS animations */}
      <div 
        className="flex flex-col justify-between gap-4 mb-8 lg:flex-row"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        {/* Filter Type */}
        <div className="w-full lg:w-auto">
          <p className="mb-2 font-bold text-gray-700">Filter Type</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={resetFilter}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'all' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-right"
              data-aos-delay="400"
            >
              All
            </button>
            <button
              onClick={() => filterType('burger')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'burger' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-right"
              data-aos-delay="450"
            >
              Burgers
            </button>
            <button
              onClick={() => filterType('pizza')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'pizza' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-right"
              data-aos-delay="500"
            >
              Pizzas
            </button>
            <button
              onClick={() => filterType('salad')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'salad' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-right"
              data-aos-delay="550"
            >
              Salads
            </button>
            <button
              onClick={() => filterType('chicken')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'chicken' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-right"
              data-aos-delay="600"
            >
              Chicken
            </button>
          </div>
        </div>
        
        {/* Filter Price */}
        <div className="w-full lg:w-auto">
          <p className="mb-2 font-bold text-gray-700">Filter Price</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => filterPrice('low')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'low' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-left"
              data-aos-delay="400"
            >
              ৳ 0 - 300
            </button>
            <button
              onClick={() => filterPrice('medium')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'medium' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-left"
              data-aos-delay="450"
            >
              ৳ 301 - 600
            </button>
            <button
              onClick={() => filterPrice('high')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'high' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-left"
              data-aos-delay="500"
            >
              ৳ 601 - 900
            </button>
            <button
              onClick={() => filterPrice('premium')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 border border-yellow-600 rounded-full transition-all duration-300 text-xs sm:text-sm ${
                activeFilter === 'premium' 
                  ? 'bg-yellow-600 text-white' 
                  : 'text-yellow-600 hover:bg-yellow-600 hover:text-white'
              }`}
              data-aos="fade-left"
              data-aos-delay="550"
            >
              ৳ 901+
            </button>
          </div>
        </div>
      </div>

      {/* Display Foods with AOS animations */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4">
        {displayedFoods.map((item, index) => (
          <div
            key={item.id}
            className="overflow-hidden transition-all duration-500 bg-white border border-gray-100 shadow-md rounded-xl sm:rounded-2xl sm:shadow-lg hover:shadow-xl hover:scale-105"
            data-aos="fade-up"
            data-aos-delay={index * 100}
            data-aos-once="true"
          >
            {/* Image Section - Square */}
            <div className="relative pb-[100%] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 object-cover w-full h-full transition-transform duration-500 hover:scale-110"
              />
            </div>
            
            {/* Content Section - Compact */}
            <div className="p-2 sm:p-3">
              <div className="flex flex-col gap-1">
                <p className="font-bold text-gray-800 text-xs sm:text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                  {item.name}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-bold text-yellow-600 sm:text-lg">
                    {item.price}
                  </span>
                  <button 
                    onClick={(e) => addToCart(item, e)}
                    className="px-2 py-1 text-xs font-semibold text-white transition-all duration-300 bg-yellow-500 rounded-full hover:bg-yellow-600 sm:px-3 sm:py-1 hover:scale-110"
                    data-lenis-prevent 
                  >
                    Add +
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Explore More Button  */}
      {foods.length > 8 && !showAll && (
        <div 
          className="flex justify-center mt-12"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <button
            onClick={toggleShowAll}
            className="px-8 py-4 text-lg font-semibold text-white transition-all duration-300 transform bg-yellow-500 rounded-full shadow-lg hover:bg-yellow-600 hover:scale-105 hover:-translate-y-1"
          >
            Explore More ({foods.length - 8} more items)
          </button>
        </div>
      )}

      {/* Show Less Button - Only show when all items are displayed */}
      {showAll && foods.length > 8 && (
        <div 
          className="flex justify-center mt-8"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <button
            onClick={toggleShowAll}
            className="px-8 py-3 font-semibold text-yellow-600 transition-all duration-300 bg-white border-2 border-yellow-600 rounded-full shadow-lg hover:bg-yellow-50 hover:scale-105"
          >
            Show Less
          </button>
        </div>
      )}

      {/* No results message */}
      {foods.length === 0 && (
        <div 
          className="py-12 text-center"
          data-aos="fade-up"
        >
          <h3 className="text-2xl font-bold text-gray-600">No items found</h3>
          <p className="mt-2 text-gray-500">Try adjusting your filters</p>
          <button
            onClick={resetFilter}
            className="px-6 py-2 mt-4 text-white transition-colors duration-300 bg-yellow-500 rounded-full hover:bg-yellow-600"
          >
            Show All Items
          </button>
        </div>
      )}
    </section>
  );
};

export default Menu;