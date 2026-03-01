export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        vaultBlack: "#0f0f0f",
        deepPurple: "#1e1b2e",
        bloodRed: "#7f1d1d",
        neonBlue: "#3b82f6",
      },
      boxShadow: {
        glow: "0 0 20px rgba(59,130,246,0.6)",
      }
    },
  },
  plugins: [],
};