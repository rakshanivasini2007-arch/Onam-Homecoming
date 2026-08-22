/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kasavu: {
          50: '#FBF8F0',
          100: '#F7EFCF',
          200: '#EEDC9A',
          300: '#E4C765',
          400: '#DBB63B',
          500: '#C99E21',
          600: '#A77D16',
          700: '#7E5B11',
          800: '#5A3E0F',
          900: '#3D280A',
        },
        kerala: {
          green: {
            DEFAULT: '#0B4626',
            50: '#F0FDF4',
            100: '#DCFCE7',
            200: '#BBF7D0',
            300: '#86EFAC',
            400: '#4ADE80',
            500: '#22C55E',
            600: '#16A34A',
            700: '#15803D',
            800: '#0F6230',
            900: '#093E1F',
            950: '#052914',
          },
          gold: {
            DEFAULT: '#F59E0B',
            light: '#FDE68A',
            dark: '#B45309',
            rich: '#EAB308',
          },
          cream: {
            DEFAULT: '#FDFBF7',
            50: '#FFFFFF',
            100: '#FAF7F2',
            200: '#F4ECE0',
            300: '#E8DCB8',
          },
          orange: {
            DEFAULT: '#EA580C',
            light: '#FB923C',
            dark: '#C2410C',
          },
          maroon: {
            DEFAULT: '#7F1D1D',
            light: '#991B1B',
            dark: '#450A0A',
          }
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        festive: ['"Cinzel Decorative"', 'serif']
      },
      backgroundImage: {
        'pookalam-pattern': "radial-gradient(circle, rgba(234, 179, 8, 0.08) 10%, transparent 10.5%), radial-gradient(circle, rgba(14, 77, 42, 0.05) 15%, transparent 15.5%)",
        'kasavu-border': "repeating-linear-gradient(90deg, #EAB308 0px, #EAB308 12px, #0B4626 12px, #0B4626 24px)",
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        }
      }
    },
  },
  plugins: [],
}
