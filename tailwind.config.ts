import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1020",
        foreground: "#E2E8F0",
        card: "#121933",
        muted: "#94A3B8",
        accent: "#60A5FA"
      }
    }
  },
  plugins: []
};

export default config;
