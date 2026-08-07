/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#0a0305',
        wine: '#3a0713',
        crimson: '#7a0c22',
        rose: '#c4243f',
        bloom: '#e6516b',
        blush: '#ffc9d4',
        petal: '#ffe4ea',
        gold: '#d9a86c',
        cream: '#fff6f2',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        script: ['var(--font-caveat)', 'cursive'],
        body: ['var(--font-quicksand)', 'sans-serif'],
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-110vh) translateX(var(--drift,20px)) rotate(360deg)', opacity: '0' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.13)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.13)' },
          '70%': { transform: 'scale(1)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-8deg)' },
          '50%': { transform: 'rotate(8deg)' },
        },
      },
      animation: {
        floatUp: 'floatUp linear infinite',
        heartbeat: 'heartbeat 1.4s ease-in-out infinite',
        flicker: 'flicker 3s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        wiggle: 'wiggle 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
