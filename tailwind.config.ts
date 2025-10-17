import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{html,ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        chakra: ["var(--font-chakra-petch)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
