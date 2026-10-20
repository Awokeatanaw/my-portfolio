/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        spinCube: {
          '0%': { transform: 'rotateX(-20deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(-20deg) rotateY(360deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'spin-slow': 'spinCube 14s linear infinite',
        'spin-fast': 'spinCube 4s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
      colors: {
        primary: '#4f46e5',      // Indigo 600
        accent: '#0ea5e9',       // Sky 500
        background: 'var(--bg-primary)',
        surface: 'var(--surface-card)',
        'surface-muted': 'var(--surface-muted)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'border-subtle': 'var(--border-subtle)',
        darkText: '#0f172a',     // Slate 900
        mutedText: '#64748b',    // Slate 500
        frontendBg: '#e0e7ff',
        backendBg: '#ede9fe',
        databaseBg: '#e0f2fe',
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
        '3xl': '0 35px 60px -15px rgba(15, 23, 42, 0.25)',
        '4xl': '0 45px 70px -20px rgba(15, 23, 42, 0.35)',
        'cube': '0 20px 50px rgba(79, 70, 229, 0.18)',
        'glow': '0 0 40px -10px rgba(99, 102, 241, 0.35)',
        'card': '0 10px 30px -10px rgba(15, 23, 42, 0.06)',
        'card-hover': '0 25px 50px -12px rgba(79, 70, 229, 0.14)',
      },
    },
  },
  plugins: [],
};