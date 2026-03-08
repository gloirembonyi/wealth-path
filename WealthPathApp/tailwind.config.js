/** @type {import('tailwindcss').Config} */

module.exports = {

  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {

    extend: {

      colors: {

        "primary": "#0ac247",

        "gold": "#d4af37",

        "background-light": "#f5f8f6",

        "background-dark": "#102216",

      },

      fontFamily: {

        "display": ["Inter", "sans-serif"]

      },

      borderRadius: {

        "DEFAULT": "0.25rem",

        "lg": "0.5rem",

        "xl": "0.75rem",

        "full": "9999px"

      },

    },

  },

  plugins: [],

};

