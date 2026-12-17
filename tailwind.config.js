/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        surface: {
          light: '#ffffff',
          subtle: '#f7f7fb',
          dark: '#050507',
          violet: '#0e0717',
        },
      },
      boxShadow: {
        glass: '0 10px 34px -10px rgba(15, 23, 42, 0.09)',
        'glass-dark': '0 14px 40px -12px rgba(2, 6, 23, 0.65)',
        glow: '0 8px 28px -6px rgba(167, 139, 250, 0.45)',
        'glow-coral': '0 10px 30px -6px rgba(251, 146, 60, 0.42)',
      },
      backgroundImage: {
        'cta-gradient':
          'linear-gradient(135deg, #a78bfa 0%, #f472b6 50%, #fb923c 100%)',
        'mesh-sky':
          'radial-gradient(circle at 15% 20%, rgba(186, 230, 253, 0.9), transparent 55%), radial-gradient(circle at 85% 80%, rgba(196, 181, 253, 0.55), transparent 55%), linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)',
        'mesh-lavender':
          'radial-gradient(circle at 80% 15%, rgba(216, 180, 254, 0.65), transparent 55%), radial-gradient(circle at 15% 85%, rgba(191, 219, 254, 0.7), transparent 55%), linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%)',
        'mesh-peach':
          'radial-gradient(circle at 15% 20%, rgba(216, 180, 254, 0.65), transparent 50%), radial-gradient(circle at 85% 80%, rgba(253, 186, 116, 0.65), transparent 55%), linear-gradient(135deg, #fff7ed 0%, #faf5ff 100%)',
        'mesh-slate':
          'radial-gradient(circle at 20% 20%, rgba(199, 210, 254, 0.7), transparent 55%), radial-gradient(circle at 85% 75%, rgba(226, 232, 240, 0.9), transparent 55%), linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
      },
    },
  },
  plugins: [],
};
