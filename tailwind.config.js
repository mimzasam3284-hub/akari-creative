/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1A0904",
        canvas: "#2B0F05",
        ember: {
          deep: "#7A2A0A",
          base: "#C1440E",
          light: "#FF7A30",
          glow: "#FFB066",
        },
        cream: "#FAF4EC",
      },
      fontFamily: {
        display: ["var(--font-shippori)", "serif"],
        body: ["var(--font-noto)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scaleX(1)" },
          "50%": { opacity: "0.55", transform: "scaleX(0.85)" },
        },
        drift: {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "10%": { opacity: "0.8" },
          "100%": { transform: "translateY(-120px) translateX(20px)", opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        flicker: "flicker 3.2s ease-in-out infinite",
        drift: "drift 6s ease-in infinite",
        fadeUp: "fadeUp 0.9s ease-out forwards",
      },
    },
  },
  plugins: [],
};
