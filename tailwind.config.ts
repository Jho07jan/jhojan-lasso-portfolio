import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07080f",
        graphite: "#10121d",
        glass: "rgba(255,255,255,0.08)",
        cyan: "#35e0ff",
        coral: "#ff6b6b",
        lime: "#c6ff6b",
        gold: "#ffd166"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(53, 224, 255, 0.22)",
        coral: "0 0 45px rgba(255, 107, 107, 0.2)"
      },
      backgroundImage: {
        "noise-gradient":
          "radial-gradient(circle at 15% 20%, rgba(53,224,255,.18), transparent 28%), radial-gradient(circle at 85% 12%, rgba(255,209,102,.15), transparent 26%), radial-gradient(circle at 78% 76%, rgba(255,107,107,.17), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;
