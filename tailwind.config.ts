import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx,css,scss,sass}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/screens/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--cormorant-garamond)"],
        jost: ["var(--jost-variable-mono)"],
      },
      colors: {
        textColor: "#2e0352",
        textColorGray500: "#667085",
        textColorGray900: "#101828",
        trashRed: "#D92D20",
        background: "var(--background)",
        foreground: "var(--foreground)",
        otpBorder: "#d0d5dd",
        orange: "#F18313",
        badgeBg: "#EAECF0",
        pfOrange: "#f8c189",
        tabBadge: "#eaecf0bc",
        warning: "#DC6803",
        textSecondaryGrey: "#344054",
        textInitialGrey: "#f2f4f7",
        badgeSecondary: "#F6AC62",
      },
    },
  },
  plugins: [],
};
export default config;
