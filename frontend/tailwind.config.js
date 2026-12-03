/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medai: {
          bg: "#070B14",
          sidebar: "#0D1726",
          card: "#111D33",
          cardHover: "#162544",
          cardBorder: "#1E293B",
          border: "#1E293B",
          borderHover: "#334155",
          primary: "#00D2FF",
          secondary: "#3B82F6",
          accent: "#0284c7",
          text: "#f8fafc",
          muted: "#94a3b8",
          dark: "#05080f",
          success: "#10b981",
          warning: "#f59e0b",
          danger: "#ef4444",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
}
