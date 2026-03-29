import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CustomCursor } from "@/components/custom-cursor";
import { Navbar } from "@/components/navbar";
import { AnimatedBackground } from "@/components/animated-background";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shivangi Ahuja | Portfolio",
  description: "Personal Portfolio of Shivangi Ahuja - AI/ML Enthusiast & Full-Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-sans selection:bg-baby-blue/30 overflow-x-hidden">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AnimatedBackground />
          <CustomCursor />
          <Navbar />
          <main className="flex-grow pt-24">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
