import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",

    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",

    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "hsl(180, 29%, 50%)",

        "cyan-50": "hsl(180, 52%, 96%)",

        "cyan-100": "hsl(180, 31%, 95%)",

        "dark-grayish-cyan": "hsl(180, 8%, 52%)",

        "very-dark-grayish-cyan": "hsl(180, 14%, 20%)",
      },
    },
  },

  plugins: [],
};
export default config;
