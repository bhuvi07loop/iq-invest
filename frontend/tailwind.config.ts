import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './context/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Roboto', 'Arial', 'ui-sans-serif', 'system-ui'] },
      boxShadow: { premium: '0 24px 80px rgba(15, 23, 42, 0.12)' },
    },
  },
  plugins: [],
};

export default config;
