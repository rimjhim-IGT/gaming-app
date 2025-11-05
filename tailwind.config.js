/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        poppins: ['"Poppins"', "sans-serif"],       
        montserrat: ['"Montserrat"', "sans-serif"], 
        adlery: ['"Adlery Pro"',"sans-serif" ],        
      },
      colors: {
        primary: "#6E3FAB",
        secondary: "#9747FF",
        accent: "#F0E7B8",
        accentYellow: "#CAAC0F",
        accentLightYellow: "#EFCB0E",
        dark: "#413600",
        light: "#666666",
        white: "#ffffff",
        black: "#000000",
        black1:"#333333",
        headerBg:"#F6F7FF",
        footerBg:"#221F26"
      },
    },
  },
  plugins: [],
}