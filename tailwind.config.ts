import type { Config } from 'tailwindcss'

/**
 * Only the reset and a few helpers such as `sr-only` are used. Colours, type
 * and spacing live in app/globals.css, the look of a part in its own .module.css.
 */
const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: { extend: {} },
  plugins: [],
}

export default config
