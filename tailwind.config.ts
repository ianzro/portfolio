import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#f3eee6',
        panel: '#fffcf7',
        line: 'rgba(23, 21, 15, 0.12)',
        text: '#17150f',
        muted: '#5a5448',
        accent: '#1d3ccf'
      }
    }
  },
  plugins: []
} satisfies Config;
