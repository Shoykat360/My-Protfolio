/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#080B0F',
          light: '#F5F7F6'
        },
        surface: {
          DEFAULT: '#0F151B',
          2: '#151D25',
          light: '#FFFFFF',
          'light-2': '#EEF2F1'
        },
        border: {
          DEFAULT: '#212B34',
          light: '#DCE3E1'
        },
        ink: {
          DEFAULT: '#E9F0F5',
          muted: '#8B96A3',
          light: '#0B1114',
          'light-muted': '#5B6B68'
        },
        cyan: {
          scan: '#49E8D2'
        },
        amber: {
          pass: '#F5A524'
        },
        red: {
          fail: '#F2555A'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(73,232,210,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(73,232,210,0.06) 1px, transparent 1px)'
      },
      backgroundSize: {
        grid: '48px 48px'
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' }
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 25px) scale(0.94)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        scan: 'scan 3.2s ease-in-out infinite',
        blob: 'blob 12s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite'
      }
    }
  },
  plugins: []
}
