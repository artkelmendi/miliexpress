import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ink & paper — classic newspaper foundation
        ink: {
          DEFAULT: "#15140F", // near-black text
          soft: "#3A3833",
          muted: "#6B6760",
          faint: "#928D84",
        },
        paper: {
          DEFAULT: "#FBF9F3", // warm off-white "newsprint"
          raised: "#FFFFFF",
          sunken: "#F3F0E7",
        },
        // Brand crimson — echoes the Albanian flag
        brand: {
          DEFAULT: "#C8102E",
          dark: "#9E0C24",
          soft: "#E14258",
          wash: "#FBEBED",
        },
        line: {
          DEFAULT: "#E4DFD2", // hairline rules
          strong: "#CFC8B6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1280px",
        prose: "44rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(21,20,15,0.04), 0 8px 24px -12px rgba(21,20,15,0.18)",
        lift: "0 8px 40px -12px rgba(21,20,15,0.28)",
      },
      letterSpacing: {
        kicker: "0.14em",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        ticker: "ticker 38s linear infinite",
        "fade-up": "fade-up 0.5s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
