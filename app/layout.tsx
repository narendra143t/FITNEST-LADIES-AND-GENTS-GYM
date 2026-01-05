import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FITNEST Ladies and Gents Gym - Transform Your Body",
  description: "Premium fitness gym in Nandyala offering professional training for ladies and gents. State-of-the-art equipment, certified trainers, and results-driven programs.",
  keywords: "gym, fitness, ladies gym, gents gym, Nandyala, Andhra Pradesh, personal training, weight training",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
