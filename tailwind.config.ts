import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deal: {
          badge: "#CC0C39",
          primary: "#131921",
          accent: "#FF9900",
        },
        amazon: {
          orange: "#FF9900",
          dark: "#131921",
          navy: "#232f3e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
