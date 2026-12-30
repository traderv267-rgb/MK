import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#082850",
          navyMid: "#183858",
          teal: "#108080",
          tealDark: "#0c6666",
          aqua: "#70B0B8",
          surface: "#F7FAFC"
        }
      }
    }
  },
  plugins: []
};

export default config;
