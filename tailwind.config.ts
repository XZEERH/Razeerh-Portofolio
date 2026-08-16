import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Mendaftarkan font premium ke sistem Tailwind
        sans: ['var(--font-inter)', 'sans-serif'],
        space: ['var(--font-space)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      colors: {
        neon: {
          cyan: "#00f3ff",
          blue: "#003cff",
          purple: "#bc13fe",
        },
        dark: {
          900: "#050505",
          800: "#0a0a0a",
          700: "#141414",
        }
      },
      keyframes: {
        "robot-float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "robot-float": "robot-float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;