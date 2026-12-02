/** @type {import('tailwindcss').Config} */
import tailwindcssAnimated from "tailwindcss-animated";

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      spacing: {
        "word-1": "21.25em",
        "word-2": "27em",
        "word-3": "10em",
      },
      keyframes: {
        fadeDown: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        typing: {
          "0%": { maxWidth: "0%" },
          "100%": { maxWidth: "100%" },
        },
        blink: {
          "50%": { borderRightColor: "transparent" },
          "100%": { borderRightColor: "white" },
        },
      },
      animation: {
        "fade-down": "fadeDown .7s ease-in-out",
        "fade-right": "fadeRight 0.5s ease-in-out",
        typing: "typing 7s steps(70, end) forwards",
        blink: "blink .7s infinite",
      },
      boxShadow: {
        "3xl": "0px 8px 20px 8px #1C090A80",
        "5xl": "0px 10px 50px 30px #1C090AFC",
      },
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        "text-muted": "rgb(var(--text-muted) / <alpha-value>)",
        "text-secondary": "rgb(var(--text-secondary) / <alpha-value>)",
        "text-subtle": "rgb(var(--text-subtle) / <alpha-value>)",
        "text-faint": "rgb(var(--text-faint) / <alpha-value>)",
        "text-disabled": "rgb(var(--text-disabled) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-secondary": "rgb(var(--accent-secondary) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--surface-hover) / <alpha-value>)",
        "surface-disabled": "rgb(var(--surface-disabled) / <alpha-value>)",
        "surface-sunken": "rgb(var(--surface-sunken) / <alpha-value>)",
        "surface-deep": "rgb(var(--surface-deep) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        web: {
          "purple-1": "#8958EA",
          "purple-2": "#C7A6EB",
          "purple-3": "#CFC1F6",
          "purple-4": "#EFE2FE",
        },
      },
    },
  },

  plugins: [tailwindcssAnimated],
};
