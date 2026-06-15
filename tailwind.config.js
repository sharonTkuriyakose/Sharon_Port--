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
        // Spotlight premium dark theme palette
        dark: {
          bg: '#05070f',      // Deepest midnight blue-black
          card: '#0a0e1a',    // High contrast cards
          border: '#151c33',  // Dark borders
          text: '#f8fafc',    // Soft white text
          muted: '#94a3b8'    // Slate-400
        },
        light: {
          bg: '#f8fafc',      // Soft light slate
          card: '#ffffff',    // Plain white cards
          border: '#e2e8f0',  // Light grey borders
          text: '#0f172a',    // Slate-900 text
          muted: '#64748b'    // Slate-500
        },
        primary: {
          DEFAULT: '#38bdf8', // Neon sky blue
          dark: '#0284c7',
          light: '#7dd3fc'
        },
        secondary: {
          DEFAULT: '#818cf8', // Lavender blue
          dark: '#4f46e5',
          light: '#a5b4fc'
        },
        accent: {
          DEFAULT: '#06b6d4', // Bright cyan
          purple: '#c084fc'   // Pastel purple
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(56, 189, 248, 0.4)',
        'glow-secondary': '0 0 15px rgba(129, 140, 248, 0.4)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.3)',
      }
    },
  },
  plugins: [],
}
