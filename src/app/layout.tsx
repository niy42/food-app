import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Script from "next/script";
import AuthGuard from "@/components/AuthGuard/authGuard";
//import 'react-phone-input-2/lib/style.css'

export const metadata: Metadata = {
  title: "PocketFood",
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
