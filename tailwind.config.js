/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F172A',
        slatepanel: '#1E293B',
        accent: '#38BDF8',
        slatecopy: '#CBD5F5'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(56,189,248,0.25), 0 0 30px rgba(15,23,42,0.6)'
      }
    }
  },
  plugins: []
};
