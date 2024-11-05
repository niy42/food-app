import type { Metadata } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/styles/miuTheme";

const cormorantGaramond = localFont({
  src: "../assets/fonts/Cormorant/CormorantGaramond-Regular.ttf",
  variable: "--cormorant-garamond",
  weight: "400",
});
const jostVariable = localFont({
  src: "../assets/fonts/Jost/Jost-Regular.ttf",
  variable: "--jost-variable-mono",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Pocket Food",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jostVariable.variable} ${cormorantGaramond.variable} antialiased`}
      >
        {" "}
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}{" "}
        </ThemeProvider>
      </body>
    </html>
  );
}
