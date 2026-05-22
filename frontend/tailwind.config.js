module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 60px rgba(56, 189, 248, 0.18)",
      },
      backgroundImage: {
        cybergrid: "radial-gradient(circle at top left, rgba(56,189,248,0.16), transparent 35%), radial-gradient(circle at bottom right, rgba(168,85,247,0.12), transparent 28%), linear-gradient(135deg, rgba(15,23,42,0.92), rgba(15,23,42,0.98))",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%,100%': { opacity: 0.8 },
          '50%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
