import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    borderRadius: {
      none: "0",
      DEFAULT: "0",
      sm: "0",
      md: "0",
      lg: "0",
      xl: "0",
      "2xl": "0",
      "3xl": "0",
      full: "0",
    },
    extend: {
      colors: {
        ink: "#111111",
        paper: "#FFFFFF",
        surface: "#F7F7F5",
        muted: "#5C5C5C",
        line: "#D4D4D0",
        navy: "#0B2545",
      },
    },
  },
  plugins: [],
};

export default config;
