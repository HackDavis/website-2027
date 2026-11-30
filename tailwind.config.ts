import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

export default {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['var(--font-inter)', 'arial'],
        montserrat: ['var(--font-montserrat)', 'arial'],
        metropolis: ['var(--font-metropolis)'],
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      keyframes: {
        // Sponsors section. Seaweed and bubbles animate inside their SVGs.
        'sponsor-swim': {
          to: { transform: 'translateX(var(--swim-shift))' },
        },
        'sponsor-float': {
          from: {
            transform: 'translateY(calc(var(--u) * var(--float-range) * -1))',
          },
          to: { transform: 'translateY(calc(var(--u) * var(--float-range)))' },
        },
      },
      animation: {
        'sponsor-swim': 'sponsor-swim var(--swim-duration) linear infinite',
        'sponsor-float': 'sponsor-float 3s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        // Frosted-glass nav pill (used by Header on non-home pages)
        '.glass-pill': {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2%',
          height: '10%',
          padding: '2% 3.5%',
          borderRadius: '99em',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow:
            'inset 0 0 0 1px color-mix(in srgb, var(--glass-light) calc(var(--glass-reflex-light) * 6%), transparent 75%), inset 1.4px 2.2px 2px -2px color-mix(in srgb, var(--glass-light) calc(var(--glass-reflex-light) * 60%), transparent 75%), inset -1px 1.6px 2px -2px color-mix(in srgb, var(--glass-dark) calc(var(--glass-reflex-dark) * 10%), transparent 80%), inset 0px 2px 4px -2px color-mix(in srgb, var(--glass-dark) calc(var(--glass-reflex-dark) * 10%), transparent 80%)',
        },

        // Nav pill on the home page
        '.header-navbar': {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2%',
          height: '10%',
          padding: '2% 3.5%',
          borderRadius: '99em',
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(12px) saturate(140%)',
          WebkitBackdropFilter: 'blur(12px) saturate(140%)',
        },
      });
    }),
  ],
} satisfies Config;
