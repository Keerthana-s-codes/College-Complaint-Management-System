/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "Inter", "sans-serif"]
      },
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8"
        },
        accent: {
          500: "#22c55e",
          600: "#16a34a"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15,23,42,0.25)",
        "glass-inner": "inset 0 0 0 1px rgba(148,163,184,0.35)"
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at top left, rgba(56,189,248,0.35), transparent 55%), radial-gradient(circle at top right, rgba(129,140,248,0.35), transparent 55%)"
      }
    }
  },
  plugins: []
};

