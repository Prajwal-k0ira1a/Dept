// tailwind.config.js
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(240, 10%, 3.9%)",
        foreground: "hsl(180, 100%, 90%)",
        primary: "hsl(189, 94%, 43%)",
        secondary: "hsl(280, 80%, 50%)",
        accent: "hsl(280, 80%, 50%)",
        muted: "hsl(240, 5%, 15%)",
        border: "hsl(240, 10%, 15%)",
        ring: "hsl(189, 94%, 43%)",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px hsl(189, 94%, 43% / 0.5)",
        "glow-purple": "0 0 20px hsl(280, 80%, 50% / 0.5)",
        "glow-blue": "0 0 20px hsl(217, 91%, 60% / 0.5)",
      },
      backgroundImage: {
        "gradient-tech":
          "linear-gradient(135deg, hsl(189, 94%, 43%) 0%, hsl(280, 80%, 50%) 100%)",
        "gradient-radial":
          "radial-gradient(circle at center, hsl(189, 94%, 43% / 0.2) 0%, transparent 70%)",
      },
      borderRadius: {
        tech: "0.75rem",
      },
    },
  },
  corePlugins: {
    preflight: false, // disables Tailwind base styles
  },
  plugins: [],
};
