/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        surface: "#F1F5F9",
        foreground: "#0F172A",
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A",
        },
        primary: {
          DEFAULT: "#0F172A",
          foreground: "#F8FAFC",
        },
        secondary: {
          DEFAULT: "#F1F5F9",
          foreground: "#0F172A",
        },
        muted: {
          DEFAULT: "#F1F5F9",
          foreground: "#475569",
        },
        accent: {
          DEFAULT: "#E0F2FE",
          foreground: "#0369A1",
        },
        ice: {
          DEFAULT: "#0284C7",
          soft: "#38BDF8",
        },
        destructive: "#DC2626",
        border: "#E2E8F0",
        input: "#E2E8F0",
        ring: "#38BDF8",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        frost: "0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px -12px rgb(2 132 199 / 0.18)",
        "frost-lg": "0 1px 2px rgb(15 23 42 / 0.04), 0 20px 40px -20px rgb(2 132 199 / 0.28)",
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
