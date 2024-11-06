import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/screens/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  corePlugins: {
    preflight: true,
  },
  // important: "#_next",
  // prefix: "tw-",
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
        tableGrey: "#F9FAFB",
        primary50: "#FAD6B0",
        warning50: "#FFFAEB",
        warning500: "#F79009",
        warning600: "#F18313",
        warning700: "#B54708",
        success50: "#ECFDF3",
        success500: "#12B76A",
        success700: "#O27A48",
      },
    },
  },
  plugins: [],
};
export default config;
