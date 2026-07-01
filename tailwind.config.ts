import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
        space: ['var(--font-space)', 'Space Grotesk', 'sans-serif'],
      },
      colors: {
        bg: '#050816',
        card: '#0F172A',
        primary: '#3B82F6',
        secondary: '#06B6D4',
        success: '#22C55E',
        warning: '#FACC15',
        danger: '#EF4444',
      },
      borderRadius: {
        xl2: '16px',
      },
      boxShadow: {
        glow: '0 0 40px rgba(59,130,246,.22)',
        cyan: '0 0 50px rgba(6,182,212,.18)',
      },
      backgroundImage: {
        'radial-cyber': 'radial-gradient(circle at top left, rgba(59,130,246,.28), transparent 34%), radial-gradient(circle at 80% 20%, rgba(6,182,212,.18), transparent 34%), radial-gradient(circle at 50% 80%, rgba(34,197,94,.08), transparent 30%)',
      },
      animation: {
        shimmer: 'shimmer 2.8s linear infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        scan: 'scan 2.2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 18px rgba(59,130,246,.25)' }, '50%': { boxShadow: '0 0 58px rgba(6,182,212,.38)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        scan: { '0%': { transform: 'translateY(-110%)' }, '100%': { transform: 'translateY(110%)' } },
      }
    },
  },
  plugins: [],
}
export default config
