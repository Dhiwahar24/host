/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", 
    "./pages/**/*.{js,ts,jsx,tsx}", 
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'appointment-checkup': '#3b82f6',
        'appointment-checkup-dark': '#2563eb',
        'appointment-consultation': '#10b981',
        'appointment-consultation-dark': '#059669',
        'appointment-follow-up': '#f59e0b',
        'appointment-follow-up-dark': '#d97706',
        'appointment-procedure': '#8b5cf6',
        'appointment-procedure-dark': '#7c3aed',
      }
    }
  },
  plugins: [],
}
