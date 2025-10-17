/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'first-color': '#069c54',
        'first-color-alt': '#048654',
        'title-color': '#393939',
        'text-color': '#707070',
        'text-color-light': '#a6a6a6',
        'body-color': '#fbfefd',
        'container-color': '#ffffff',
      },
      fontFamily: {
        'body': ['Poppins', 'sans-serif'],
      },
      fontSize: {
        'biggest': '2.25rem',
        'h1': '1.5rem',
        'h2': '1.25rem',
        'h3': '1rem',
        'normal': '0.938rem',
        'small': '0.813rem',
        'smaller': '0.75rem',
      },
      spacing: {
        'header-height': '3rem',
        'mb-1': '0.5rem',
        'mb-2': '1rem',
        'mb-3': '1.5rem',
        'mb-4': '2rem',
        'mb-5': '2.5rem',
        'mb-6': '3rem',
      },
      zIndex: {
        'tooltip': '10',
        'fixed': '100',
      },
      animation: {
        'bounce-custom': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}