import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f4efe6',
        'bg-deep': '#ece5d6',
        ink: {
          DEFAULT: '#1a1613',
          soft: '#4a4038',
        },
        paper: '#fbf8f1',
        accent: {
          DEFAULT: '#c2553a',
          deep: '#a1402a',
        },
        olive: '#5f6a3c',
        wa: {
          DEFAULT: '#25D366',
          dark: '#1fb457',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter-tight)', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      borderRadius: {
        site: '18px',
      },
      boxShadow: {
        site: '0 14px 40px -18px rgba(26, 22, 19, 0.35)',
        'sm-site': '0 1px 2px rgba(26, 22, 19, 0.06)',
      },
    },
  },
  plugins: [],
}

export default config
