module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          500: '#FF9933',
          600: '#EA580C'
        },
        green: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          500: '#138808',
          600: '#15803D'
        },
        navy: {
          50: '#F0F4FF',
          100: '#E0E7FF',
          500: '#002F6C',
          600: '#001F47'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Mukta', 'sans-serif']
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}