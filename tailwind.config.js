/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--bg-canvas) / <alpha-value>)',
        strip: 'rgb(var(--bg-strip) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface) / <alpha-value>)',
        elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
        hairline: 'rgb(var(--border-hairline) / <alpha-value>)',
        ink: 'rgb(var(--text-primary) / <alpha-value>)',
        muted: 'rgb(var(--text-secondary) / <alpha-value>)',
        'on-accent': 'rgb(var(--text-on-accent) / <alpha-value>)',
        amber: {
          safelight: 'rgb(var(--accent-amber) / <alpha-value>)',
        },
        vermilion: {
          safelight: 'rgb(var(--accent-vermilion) / <alpha-value>)',
        },
      },
    },
  },
  plugins: [],
};
