import type { Config } from 'tailwindcss'

/**
 * Design tokens. Loaded from src/app/globals.css via `@config`.
 * Tailwind v4 scans source files automatically, so no `content` list is needed.
 */
const config: Config = {
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0b1f3a',
          900: '#071427',
          800: '#0f2747',
          700: '#173459',
          600: '#24466f',
        },
        gold: {
          DEFAULT: '#c9a24b',
          700: '#8a6a24',
          600: '#a8822f',
          100: '#f4ecd9',
          50: '#faf6ec',
        },
        paper: '#f8f7f4',
        ink: '#1e293b',
        muted: '#475569',
        line: '#e7e3da',
        whatsapp: { DEFAULT: '#25d366', 700: '#128c4b' },
      },
      fontFamily: {
        arabic: ['var(--font-arabic)', 'var(--font-latin)', 'system-ui', 'sans-serif'],
        latin: ['var(--font-latin)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(11 31 58 / 0.04), 0 8px 24px -12px rgb(11 31 58 / 0.12)',
        lift: '0 2px 4px rgb(11 31 58 / 0.05), 0 24px 48px -20px rgb(11 31 58 / 0.28)',
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
}

export default config
