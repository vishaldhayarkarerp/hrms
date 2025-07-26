/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './**/templates/**/*.html',
    './**/*.js',
    '../../sites/**/public/*.html',
    './public/js/**/*.js',        
    './public/css/**/*.css',
    "./hrms/public/**/*.{html,js,css}",
    "./hrms/templates/**/*.{html,py}",
    "./hrms/www/**/*.{html,js}",
    "./hrms/**/*.py"  
  ],
  safelist: [
    'bg-blue-200', // Prevent purging this class
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

