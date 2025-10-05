import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./src/**/*.{html,ts}', './node_modules/flowbite/**/*.js'],
  theme: {
    extend: {},
    fontFamily: {
      sans: ['Titillium Web', 'Inter', ...defaultTheme.fontFamily.sans],
      serif: [...defaultTheme.fontFamily.serif],
      mono: [...defaultTheme.fontFamily.mono],
    },
    colors: {
      ff: '#CB0D33',
      atr: '#992528',
      wtr: '#2B3886',
      str: '#DAA13F',
      kmd: '#E5E7EB',
      black: '#000000',
      white: '#ffffff',
      dgray: '#E5E7EB',
      lgray: '#F9FAFB',
      question: '#767676',
      cancel: '#D63636',
      accept: '#44AD34',
    },
  },
  safelist: ['bg-ff', 'bg-atr', 'bg-wtr', 'bg-str', 'bg-kmd', 'text-white', 'text-black'],
  corePlugins: {
    backgroundOpacity: false,
  },
  plugins: [
    require('flowbite/plugin')({
      charts: true,
    }),
  ],
} satisfies Config;
