import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DrukBiz Mini — Demo Storefront",
  description: "A tiny demo storefront app for learning Vercel deployment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
