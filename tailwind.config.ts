import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 28px 80px rgba(15, 23, 42, 0.08)'
      },
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#e6eeff',
          200: '#cbdcff',
          300: '#9bbcff',
          400: '#5885ff',
          500: '#2460ff',
          600: '#1b4de6',
          700: '#1538b3',
          800: '#102c8c',
          900: '#0e2471'
        }
      }
    }
  },
  plugins: []
}

export default config
