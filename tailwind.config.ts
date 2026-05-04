import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          beige: "#F5F5DC",
          offwhite: "#FAF9F6",
          lime: "#CCFF00", // Acid Lime para o seu "Turning Point"
          dark: "#1A1A1A",
        },
      },
    },
  },
  plugins: [],
};
export default config;