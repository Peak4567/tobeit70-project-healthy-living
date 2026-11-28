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
        sans: ["var(--font-kanit)", "Kanit", "sans-serif"],
      },
      colors: {
        background: "#F4F6F9",
        surface: "#FFFFFF",
        primary: {
          DEFAULT: "#4B6BFB",
          dark: "#3B5BDB",
          light: "#E8EDFF",
          periwinkle: "#93B4FD",
        },
        slate: {
          900: "#111827",
          600: "#4B5563",
          500: "#6B7280",
          200: "#E5E7EB",
          100: "#F3F4F6",
          50: "#F9FAFB",
        },
        mono: {
          50: "#F6F3FC",
          100: "#ECE6F8",
          200: "#D9CEF1",
          300: "#BDA9E4",
          400: "#9C82D3",
          500: "#7C5BBE",
          600: "#5F3E9E",
          700: "#47307A",
          800: "#2F2152",
          900: "#1B1432",
        },
        amber: {
          500: "#F59E0B",
          100: "#FEF3C7",
          200: "#FDE68A",
        },
        emerald: {
          500: "#10B981",
          100: "#D1FAE5",
          50: "#ECFDF5",
        },
      },
      borderRadius: {
        none: "0px",
        sm: "0.25rem",
        DEFAULT: "0.75rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "0.75rem",
        "2xl": "0.75rem",
        "3xl": "0.75rem",
        "4xl": "0.75rem",
      },
      boxShadow: {
        card: "0 2px 10px -2px rgba(0, 0, 0, 0.05), 0 1px 3px -1px rgba(0, 0, 0, 0.03)",
        elevated: "0 10px 25px -5px rgba(59, 91, 219, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
      },
    },
  },
  plugins: [],
};
export default config;
