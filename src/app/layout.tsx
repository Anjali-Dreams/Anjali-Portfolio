import type { Metadata } from "next";
import Background from "@/components/ui/Background";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anjali Kumari Rauniyar — Full Stack Developer & Data Analyst",
  description: "Portfolio of Anjali Kumari Rauniyar — Full Stack Developer, Data Analyst, and AI/ML Enthusiast. Explore my projects, skills, and experience.",
  keywords: "Anjali Rauniyar, Portfolio, Full Stack Developer, Data Analyst, React, Next.js, Python, AI ML",
  openGraph: {
    title: "Anjali Kumari Rauniyar — Developer Portfolio",
    description: "Crafting exceptional digital experiences through code, data, and creativity.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" style={{ cursor: "none" }}>
        <Background />
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
