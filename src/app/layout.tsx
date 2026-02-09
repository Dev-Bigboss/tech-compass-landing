import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TechCompass - Building Tomorrow's Tech Leaders",
  description:
    "From foundations to future-ready careers. RoboKids (Ages 6-16) and RoboSteer (16+) programmes that transform learners into tech professionals.",
  keywords:
    "coding education, programming courses, tech careers, software development training, data science courses, full stack developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
