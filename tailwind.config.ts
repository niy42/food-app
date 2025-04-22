import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/screens/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  important: true,
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["Cormorant"],
        jost: ["Jost"],
      },
      colors: {
        textColor: "#2e0352",
        bgColor: "#f2ebff",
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
        error50: "#fef3f2",
        error500: "#F04438",
        error700: "#b42318",
        warning600: "#F18313",
        warning700: "#B54708",
        success50: "#ECFDF3",
        success500: "#12B76A",
        success700: "#027A48",
        toastInfoBg: "#1671D9",
        toastInfoText: "#E3EFFC",
        toastSuccessBg: "#04802E",
        toastSuccessText: "#E7F6EC",
        toastWarningBg: "#DD900D",
        toastWarningText: "#FEF6E7",
        toastErrorBg: "#CB1A14",
        toastErrorText: "#FBEAE9",
        yellowInfo: "#F6D966",
        textOrange500: "#C96D10",
      },
      screens: {
        sm: { max: "768px" }, // Define sm as max-width: 640px
      },
    },
  },
  plugins: [],
};
export default config;
