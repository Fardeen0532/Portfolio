module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
        accent: ["'Bebas Neue'", "cursive"],
      },
      colors: {
        bg: "#050508",
        surface: "#0d0d14",
        card: "#12121c",
        border: "#1e1e2e",
        primary: "#7c3aed",
        accent: "#06b6d4",
        glow: "#a78bfa",
        muted: "#6b7280",
        light: "#e2e8f0",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.8s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        spin3d: "spin3d 20s linear infinite",
        pulse2: "pulse2 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          from: { boxShadow: "0 0 20px #7c3aed40" },
          to: { boxShadow: "0 0 60px #7c3aed80, 0 0 100px #06b6d440" },
        },
        slideUp: {
          from: { opacity: 0, transform: "translateY(40px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        spin3d: {
          from: { transform: "rotateY(0deg) rotateX(15deg)" },
          to: { transform: "rotateY(360deg) rotateX(15deg)" },
        },
        pulse2: {
          "0%,100%": { opacity: 0.4, transform: "scale(1)" },
          "50%": { opacity: 0.8, transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};
