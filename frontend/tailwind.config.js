/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#effaf8',
          100: '#d5f2ec',
          200: '#b0e5db',
          300: '#81d1c3',
          400: '#6bcbb8',
          500: '#48b8a3',
          600: '#6bcbb8', // Exact mint green used in UI for primary actions
          700: '#2c8f7d',
          800: '#267365',
          900: '#215d52',
          950: '#11352f',
        },
        slate: {
          50: '#f8fafa',
          100: '#eff3f2',
          200: '#dee5e4',
          300: '#c3d0ce',
          400: '#a3b7b4',
          500: '#829d99',
          600: '#63807c',
          700: '#506865',
          800: '#425553',
          900: '#10312B', // Exact dark blue used for text
          950: '#0b231f',
        },
        secondary: {
          50: '#fff5f0',
          100: '#ffe6d9',
          200: '#ffc8b0',
          300: '#ffa17d',
          400: '#ff774a',
          500: '#ff5100', // Exact orange
          600: '#eb4000',
          700: '#c22d00',
          800: '#9c2500',
          900: '#7e2102',
          950: '#450e00',
        },
        accent: {
          50: '#fffdf0',
          100: '#fff9d9',
          200: '#fff0b0',
          300: '#ffe37d',
          400: '#ffd44a',
          500: '#ffa400', // Exact yellow
          600: '#e08600',
          700: '#b86100',
          800: '#944b00',
          900: '#7a3e02',
          950: '#471f00',
        }
      }
    },
  },
  plugins: [],
}
