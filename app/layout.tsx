import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const Open_SansSans = Open_Sans({
  variable: "--font-Open_Sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "front-service",
  description: "ai servces!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${Open_SansSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
