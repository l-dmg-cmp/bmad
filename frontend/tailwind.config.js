/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        transparent: 'transparent',
        current: 'currentColor',
        white: '#FFFFFF',
        navy: {
          DEFAULT: '#141B2F',
          mid: '#898D97',
          lightest: '#E7E8EA',
        },
        salmon: {
          dark: '#E71A04',
          DEFAULT: '#FC6250',
          mid: '#FEB1A7',
          light: '#FFE7E5',
        },
        teal: {
          dark: '#18766F',
          DEFAULT: '#1E9188',
          mid: '#8EC8C3',
          lightest: '#E8F4F3',
        },
        green: {
          dark: '#3B6039',
          DEFAULT: '#80CB7B',
          hover: '#93D28E',
          mid: '#BFE5BD',
          lightest: '#DFF2DE',
        },
        red: '#E71A04',
      },
      fontFamily: {
        sans: ['SF Pro Text', 'sans-serif'],
        serif: ['SF Pro Display', 'serif'],
        mono: ['SF Mono', 'monospace'],
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '30px',
        '4xl': '36px',
        '5xl': '48px',
        '6xl': '54px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
      },
      borderRadius: {
        'sm': '4px',
        DEFAULT: '8px',
        'lg': '16px',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}