/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Color Palette
        'rose-luxe': '#DA437F',      // Primary - Signature pink for CTAs and branding
        'obsidian': '#000000',       // Primary - Elegant typography and contrast
        'pearl-white': '#F9F9F9',    // Secondary - Clean, sophisticated backgrounds
        'golden-serum': '#AA7522',   // Secondary - Luxury accents and premium highlights
        'platinum-grey': '#666666',  // Neutral - Secondary text and professional elements
        'silk-silver': '#E8E8E8',    // Neutral - Subtle dividers and form fields
        
        // Legacy colors for compatibility
        charcoal: '#0B0E11',
        rose: '#6366F1',
        blush: '#F5EDE3',
        silver: '#94A3B8',
      },
      fontFamily: {
        sans: ['Lato',  'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'],
        serif: ['"Wasted Vindey"', 'serif'],
        heading: ['"Playfair Display"', 'serif'],
        subheading: ['Lora', 'serif'],
      },
    },
  },
  plugins: [],
}