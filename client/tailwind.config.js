/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // NexInsider primary blue
        primary: {
          DEFAULT: '#0000ff',
          light: '#4d4dff',
          bright: '#6b6bff',
          dark: '#0000cc',
          glow: 'rgba(0, 0, 255, 0.3)',
        },
        // Background colors
        bg: {
          primary: '#0a0a0f',
          secondary: '#101016',
          card: '#14141c',
          elevated: '#1a1a24',
        },
        // Status colors
        success: {
          DEFAULT: '#22c966',
          light: '#34e87a',
        },
        warning: {
          DEFAULT: '#f5a623',
          light: '#ffbc42',
        },
        danger: {
          DEFAULT: '#f54545',
          light: '#ff6b6b',
        },
        purple: {
          DEFAULT: '#9966ff',
          light: '#b388ff',
        },
        // Text colors
        text: {
          primary: '#f8f8fc',
          secondary: '#a8a8b8',
          muted: '#707080',
        },
        // Shadcn compatibility
        border: '#1a1a24',
        input: '#1a1a24',
        ring: '#0000ff',
        background: '#0a0a0f',
        foreground: '#f8f8fc',
        secondary: {
          DEFAULT: '#101016',
          foreground: '#f8f8fc',
        },
        destructive: {
          DEFAULT: '#f54545',
          foreground: '#f8f8fc',
        },
        muted: {
          DEFAULT: '#14141c',
          foreground: '#a8a8b8',
        },
        accent: {
          DEFAULT: '#1a1a24',
          foreground: '#f8f8fc',
        },
        popover: {
          DEFAULT: '#14141c',
          foreground: '#f8f8fc',
        },
        card: {
          DEFAULT: '#14141c',
          foreground: '#f8f8fc',
        },
      },
      fontFamily: {
        sans: ['Nexa', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Consolas', 'Monaco', 'monospace'],
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 0, 255, 0.3)',
        'glow-sm': '0 0 10px rgba(0, 0, 255, 0.2)',
        'glow-success': '0 0 15px rgba(34, 201, 102, 0.3)',
        'glow-warning': '0 0 15px rgba(245, 166, 35, 0.3)',
        'glow-danger': '0 0 15px rgba(245, 69, 69, 0.3)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0, 0, 255, 0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(0, 0, 255, 0.5)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'pulse-slow': 'pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      backgroundImage: {
        'grid-pattern': `
          linear-gradient(rgba(0, 0, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 0, 255, 0.03) 1px, transparent 1px)
        `,
        'gradient-radial': 'radial-gradient(ellipse at top, var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
    },
  },
  plugins: [],
};
