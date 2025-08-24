/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Black theme base colors
        'black-primary': '#000000',
        'black-secondary': '#0A0A0A',
        'black-tertiary': '#111111',
        'black-accent': '#1A1A1A',
        'black-elevated': '#1E1E1E',
        
        // Classy accent colors
        'gold': '#FFD700',
        'gold-light': '#FFE55C',
        'gold-dark': '#B8860B',
        'silver': '#C0C0C0',
        'silver-light': '#E5E5E5',
        'silver-dark': '#808080',
        
        // Creative accent colors
        'emerald': '#10B981',
        'emerald-light': '#34D399',
        'emerald-dark': '#059669',
        'sapphire': '#3B82F6',
        'sapphire-light': '#60A5FA',
        'sapphire-dark': '#2563EB',
        'amethyst': '#8B5CF6',
        'amethyst-light': '#A78BFA',
        'amethyst-dark': '#7C3AED',
        'ruby': '#EF4444',
        'ruby-light': '#F87171',
        'ruby-dark': '#DC2626',
        
        // Sophisticated grays
        'charcoal': '#2D2D2D',
        'charcoal-light': '#404040',
        'charcoal-dark': '#1F1F1F',
        'slate': '#475569',
        'slate-light': '#64748B',
        'slate-dark': '#334155',
        
        // AWS-inspired but classy
        'aws-gold': '#FFD700',
        'aws-silver': '#C0C0C0',
        'aws-charcoal': '#2D2D2D'
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
        'serif': ['Georgia', 'serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 215, 0, 0.6)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        sparkle: {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'scale(1.2) rotate(180deg)', opacity: '0.8' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'black-gradient': 'linear-gradient(135deg, #000000 0%, #0A0A0A 50%, #111111 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #FFE55C 50%, #B8860B 100%)',
        'emerald-gradient': 'linear-gradient(135deg, #10B981 0%, #34D399 50%, #059669 100%)',
        'sapphire-gradient': 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 50%, #2563EB 100%)',
        'amethyst-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 50%, #7C3AED 100%)',
        'hero-gradient': 'linear-gradient(135deg, #000000 0%, #0A0A0A 50%, #111111 100%)',
        'card-gradient': 'linear-gradient(135deg, #0A0A0A 0%, #111111 100%)',
        'elegant-gradient': 'linear-gradient(45deg, #FFD700, #C0C0C0, #10B981, #3B82F6)',
        'luxury-gradient': 'linear-gradient(135deg, #000000 0%, #2D2D2D 50%, #475569 100%)'
      },
      boxShadow: {
        'gold': '0 0 20px rgba(255, 215, 0, 0.3)',
        'emerald': '0 0 20px rgba(16, 185, 129, 0.3)',
        'sapphire': '0 0 20px rgba(59, 130, 246, 0.3)',
        'amethyst': '0 0 20px rgba(139, 92, 246, 0.3)',
        'ruby': '0 0 20px rgba(239, 68, 68, 0.3)',
        'elegant': '0 8px 32px rgba(255, 215, 0, 0.15)',
        'luxury': '0 8px 32px rgba(0, 0, 0, 0.8)',
        'black': '0 8px 32px rgba(0, 0, 0, 0.9)'
      }
    },
  },
  plugins: [],
} 