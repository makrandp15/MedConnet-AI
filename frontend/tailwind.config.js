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
          50: '#F0F9F8',
          100: '#DBF1EC',
          200: '#BBE2D9',
          300: '#90CDC0',
          400: '#7BCCBE', 
          500: '#6FC7B9',
          600: '#63C3B1', // Exact mint teal used in UI for primary actions
          700: '#4EB7A3',
          800: '#3D9E8B',
          900: '#2A6359',
          950: '#112E2A',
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
        },
        background: '#F8FAFC', // Clean slate-50 matching the medical theme
      }
    },
  },
  plugins: [],
}
