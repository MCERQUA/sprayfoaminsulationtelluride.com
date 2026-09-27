import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#a04100",
        "primary-container": "#ff6b00",
        "secondary": "#6b4423",
        "secondary-container": "#8c5a2e",
        "tertiary": "#0e6c44",
        "tertiary-container": "#57a97b",
        "background": "#fcf9f6",
        "surface": "#fcf9f6",
        "surface-container-low": "#f6f1ec",
        "surface-container": "#f0e9e2",
        "surface-container-high": "#eae2d9",
        "surface-container-highest": "#e4dbd1",
        "surface-container-lowest": "#ffffff",
        "on-background": "#1f1a16",
        "on-surface": "#1f1a16",
        "on-surface-variant": "#5a4136",
        "outline": "#8e7164",
        "outline-variant": "#e2bfb0",
        "inverse-surface": "#2f2925",
        "inverse-on-surface": "#f5efe9",
        "error": "#ba1a1a",
        "on-primary": "#ffffff",
        "on-secondary": "#ffffff",
        "on-tertiary": "#ffffff",
        "surface-variant": "#e4dbd1",
        "primary-fixed": "#ffdbcc",
        "primary-fixed-dim": "#ffb693",
        "secondary-fixed": "#f3e0cc",
        "secondary-fixed-dim": "#e0c2a2",
        "tertiary-fixed": "#a0f4c1",
        "tertiary-fixed-dim": "#84d8a7",
      },
      fontFamily: {
        headline: ["Work Sans"],
        body: ["Inter"],
        label: ["Inter"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
