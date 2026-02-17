/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // --- UPDATED CUBE ANIMATION ---
      keyframes: {
        spinCube: {
          // -20deg provides the tilted "downward" look seen in your reference images
          '0%': { transform: 'rotateX(-20deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(-20deg) rotateY(360deg)' },
        }
      },
      animation: {
        'spin-slow': 'spinCube 12s linear infinite', // Slightly slower for a more premium feel
        'spin-fast': 'spinCube 4s linear infinite',
      },
      // ------------------------------
      
      colors: {
        primary: '#9333ea',      // Deep purple
        accent: '#ec4899',       // Pink
        background: '#fdf4ff',   // Light background
        darkText: '#1e1b4b',
        mutedText: '#64748b',
        frontendBg: '#e0e7ff',   // Light blue for Frontend badges
        backendBg: '#f3e8ff',    // Light purple for Backend
        databaseBg: '#fce7f3',   // Light pink for Databases
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
        '4xl': '2560px',
        '5xl': '3840px',
      },
      spacing: {
        '18': '4.5rem',
        '112': '28rem',
        '128': '32rem',
        '144': '36rem',
        '160': '40rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
        '10xl': '108rem',
        'none': 'none',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      fontSize: {
        '2xs': ['0.625rem', '0.75rem'],
        '10xl': ['9rem', '1'],
        '11xl': ['10rem', '1'],
        '12xl': ['12rem', '1'],
      },
      boxShadow: {
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
        '4xl': '0 45px 70px -20px rgba(0, 0, 0, 0.35)',
        // Added a soft purple shadow specifically for the floating cube faces
        'cube': '0 20px 50px rgba(147, 51, 234, 0.15)',
      },
    },
  },
  plugins: [],
};