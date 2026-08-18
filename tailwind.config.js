/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14213D",
        paper: "#F7F8FA",
        surface: "#FFFFFF",
        border: "#E2E5EA",
        muted: "#5C6478",
        teal: {
          50: "#EAF4F4",
          100: "#CFE6E6",
          400: "#22999B",
          500: "#0F7173",
          600: "#0C5B5D",
          700: "#0A4849",
        },
        status: {
          confirmed: "#2D6A4F",
          confirmedBg: "#E7F3ED",
          pending: "#A9720B",
          pendingBg: "#FBF0DD",
          urgent: "#B3261E",
          urgentBg: "#FBE8E7",
          cancelled: "#5C6478",
          cancelledBg: "#EDEEF1",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}
