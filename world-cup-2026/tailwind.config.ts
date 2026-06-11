import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          50: "#f2fbf6",
          100: "#dcf5e7",
          600: "#16884f",
          700: "#116b41"
        },
        ink: {
          900: "#101820",
          700: "#283745",
          500: "#667685"
        }
      },
      boxShadow: {
        soft: "0 14px 40px -28px rgba(16, 24, 32, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
