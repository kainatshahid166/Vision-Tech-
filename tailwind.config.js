/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  /* 🔒 Safelist for dynamic service card colors */
  safelist: [
    // SKY
    "border-sky-200",
    "border-sky-400",
    "bg-sky-500",
    "text-sky-500",

    // EMERALD
    "border-emerald-200",
    "border-emerald-400",
    "bg-emerald-500",
    "text-emerald-500",

    // VIOLET
    "border-violet-200",
    "border-violet-400",
    "bg-violet-500",
    "text-violet-500",

    // ORANGE
    "border-orange-200",
    "border-orange-400",
    "bg-orange-500",
    "text-orange-500",

    // INDIGO
    "border-indigo-200",
    "border-indigo-400",
    "bg-indigo-500",
    "text-indigo-500",

    // GREEN
    "border-green-200",
    "border-green-400",
    "bg-green-500",
    "text-green-500",
  ],

  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      keyframes: {
        shine: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shine: "shine 2s linear infinite",
      },
    },
  },

  plugins: [],
};
