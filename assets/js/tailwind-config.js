/**
 * Tailwind CSS CDN configuration.
 * Must load before the Tailwind CDN script.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        livvo: {
          dark: '#0B1120',
          primary: '#0f172a',
          accent: '#0ea5e9',
          gold: '#d4af37',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-fast': 'floatFast 3s ease-in-out infinite',
        ticker: 'ticker 30s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounceSubtle 2s infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        drive: 'drive 1s infinite',
        'fly-plane': 'flyPlane 15s linear infinite',
        'spin-slow': 'spinSlow 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        floatFast: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        bounceSubtle: {
          '0%, 100%': {
            transform: 'translateY(-3%)',
            animationTimingFunction: 'cubic-bezier(0.8,0,1,1)',
          },
          '50%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0,0,0.2,1)',
          },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drive: {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(1px)' },
          '100%': { transform: 'translateY(0)' },
        },
        flyPlane: {
          '0%': { transform: 'translate(-100px, 10px) rotate(5deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate(400px, -20px) rotate(5deg)', opacity: '0' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
};
