import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B132B',
        brass: '#B8860B',
        alabaster: '#F6F5FA',
        'obsidian-deep': '#0D0F12',
        graphite: '#171A1F',
        parchment: '#F2F0EA',
        ivory: '#EFECE6',
        slatejur: '#4A5058',
        'brass-light': '#C59B52',
        'brass-muted': '#A67C37',
        verdict: '#1E5631',
        terracotta: '#9E2A2B',
        cotation: '#D8D4CC',
        'cotation-dark': '#2A2E35',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Newsreader', 'Libre Baskerville', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.02em',
      },
    },
  },
  plugins: [],
};

export default config;
