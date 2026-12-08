import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace']
      },
      letterSpacing: {
        tightest: '-0.03em'
      },
      boxShadow: {
        'hard-sm': '3px 3px 0px #111111',
        'hard-md': '6px 6px 0px #111111',
        'hard-lg': '10px 10px 0px #111111'
      },
      borderWidth: {
        '3': '3px'
      }
    }
  },
  plugins: []
} satisfies Config;
