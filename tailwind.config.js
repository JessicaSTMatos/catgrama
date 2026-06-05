/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#B6D900',
          soft:    '#DDEB8C',
          muted:   '#EEF7B0',
          dark:    '#8FA900',
          50:      '#F6FCD0',
          100:     '#EEF7B0',
          200:     '#DDEB8C',
          300:     '#CADB60',
          400:     '#B6D900',
          500:     '#8FA900',
          600:     '#6E8300',
        },
        beige: {
          DEFAULT: '#FFF8E8',
          soft:    '#F8F3E7',
          border:  '#EAE0CA',
          deep:    '#DED1B5',
        },
        cat: {
          dark:   '#1E1E1E',
          medium: '#6B6B6B',
          light:  '#ADADAD',
          faint:  '#DCDCDC',
        },
        brand: {
          green:        '#B6D900',
          'green-soft': '#DDEB8C',
          beige:        '#FFF8E8',
          'beige-soft': '#F8F3E7',
          black:        '#1E1E1E',
          gray:         '#6B6B6B',
          white:        '#FFFFFF',
          purple:       '#9B5DE5',
        },
      },
      fontFamily: {
        sans:    ['var(--font-nunito)',  'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-nunito)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:         '0 1px 6px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 24px rgba(0,0,0,0.10)',
        primary:      '0 4px 16px rgba(182,217,0,0.32)',
        'primary-lg': '0 8px 28px rgba(182,217,0,0.22)',
        inset:        'inset 0 1px 3px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'fade-in':  'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.45s ease-out forwards',
        float:      'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
