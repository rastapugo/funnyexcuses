import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Excuse Generator",
  description: "Generate funny believable excuses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
