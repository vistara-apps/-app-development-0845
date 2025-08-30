/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 90% 50%)',
        accent: 'hsl(160 70% 45%)',
        bg: 'hsl(230 10% 95%)',
        surface: 'hsl(0 0% 100%)',
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1', fontWeight: '800' }],
        'heading': ['1.5rem', { lineHeight: '1.2', fontWeight: '700' }],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px', 
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 16px 48px hsla(0, 0%, 0%, 0.24)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 400ms ease-in-out',
      },
    },
  },
  plugins: [],
}