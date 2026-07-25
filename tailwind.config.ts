import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deal: {
          badge: "#CC0C39", // discount badge red
          primary: "#131921", // amazon-inspired dark header
          accent: "#FF9900",
        },
      },
    },
  },
  plugins: [],
};

export default config;
