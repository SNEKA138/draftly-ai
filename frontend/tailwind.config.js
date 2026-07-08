/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C4CF1",
          50: "#F4F1FE",
          100: "#E9E3FD",
          200: "#CFC1FB",
          300: "#B49FF8",
          400: "#8F73F4",
          500: "#6C4CF1",
          600: "#5333D8",
          700: "#4027AC",
          800: "#2E1C7D",
          900: "#1E124F",
        },
        indigo: {
          DEFAULT: "#4F46E5",
        },
      },
      borderRadius: {
        xl2: "16px",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(108,76,241,0.25)",
        card: "0 4px 20px rgba(15,15,35,0.06)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0, transform: "translateY(8px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
      },
      animation: {
        fadeIn: "fadeIn 0.35s ease-out",
      },
    },
  },
  plugins: [],
};
