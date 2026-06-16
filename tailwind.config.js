/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./apps/web/app/**/*.{js,ts,jsx,tsx,mdx}", "./apps/web/components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: {
          canvas: "#050308",
          panel: "rgba(255,255,255,0.04)",
          input: "rgba(0,0,0,0.3)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A39BB0",
          muted: "#A39BB0",
        },
        accent: {
          DEFAULT: "#5E43A1",
          hover: "#6B4DB8",
          glow: "#B286FD",
          transparent: "rgba(94,67,161,0.15)",
        },
        glass: {
          border: "rgba(255,255,255,0.05)",
          highlight: "rgba(255,255,255,0.15)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        md: "6px",
        lg: "10px",
        xl: "14px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
