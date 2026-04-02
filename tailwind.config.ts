import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#00033D",
          deep: "#010025",
        },
        primary: {
          DEFAULT: "#0033FF",
          light: "#3366FF",
        },
        accent: {
          DEFAULT: "#977DFF",
          light: "#B8A5FF",
        },
        soft: "#F2E6EE",
        violet: "#0600AB",
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
      },
      backgroundImage: {
        "gradient-dark": "linear-gradient(135deg, #00033D 0%, #0600AB 100%)",
        "gradient-blue": "linear-gradient(135deg, #0033FF 0%, #977DFF 100%)",
        "gradient-glow": "radial-gradient(ellipse at center, rgba(0,51,255,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,51,255,0.3)",
        "glow-sm": "0 0 20px rgba(0,51,255,0.2)",
        "glow-accent": "0 0 40px rgba(151,125,255,0.3)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "grain": "grain 8s steps(10) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -10%)" },
          "20%": { transform: "translate(-15%, 5%)" },
          "30%": { transform: "translate(7%, -25%)" },
          "40%": { transform: "translate(-5%, 25%)" },
          "50%": { transform: "translate(-15%, 10%)" },
          "60%": { transform: "translate(15%, 0%)" },
          "70%": { transform: "translate(0%, 15%)" },
          "80%": { transform: "translate(3%, 35%)" },
          "90%": { transform: "translate(-10%, 10%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
