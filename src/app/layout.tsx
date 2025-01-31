import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Script from "next/script";
import AuthGuard from "@/components/AuthGuard/authGuard";

export const metadata: Metadata = {
  title: "Pocket Food",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <AuthGuard>{children}</AuthGuard>
        </Suspense>
        <Script
          src="https://js.paystack.co/v2/inline.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
