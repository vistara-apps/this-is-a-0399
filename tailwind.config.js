/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(220, 85%, 55%)",
        accent: "hsl(170, 70%, 50%)",
        bg: "hsl(220, 15%, 98%)",
        surface: "hsl(0, 0%, 100%)",
        text: "hsl(220, 15%, 20%)",
        muted: "hsl(220, 15%, 60%)",
        // Dark theme colors
        'dark-bg': "hsl(220, 15%, 8%)",
        'dark-surface': "hsl(220, 15%, 12%)",
        'dark-text': "hsl(220, 15%, 90%)",
        'dark-muted': "hsl(220, 15%, 60%)",
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 15%, 20%, 0.10)',
        'outline': '0 0 0 3px hsl(220, 85%, 55%, 0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.215, 0.610, 0.355, 1.000)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.215, 0.610, 0.355, 1.000)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}