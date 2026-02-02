/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Inter", "Arial"],
      },
      colors: {
        ge: {
          bg0: "var(--bg-0)",
          bg1: "var(--bg-1)",
          text: "var(--text)",
          muted: "var(--muted)",
          gold: "var(--gold)",
          gold2: "var(--gold-2)",
          blue: "var(--blue)",
        },
      },
      boxShadow: {
        glowGold: "0 0 0 1px rgba(212,175,55,0.25), 0 18px 55px rgba(212,175,55,0.18)",
        glowBlue: "0 0 0 1px rgba(46,124,246,0.22), 0 18px 55px rgba(46,124,246,0.16)",
        soft: "0 16px 60px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
