import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ALeadMate - The System for Modern Growth",
  description: "LinkedIn growth isn't about the next AI feature. It's about a consistent system. ALeadMate provides the infrastructure to build your authority, automate your pillars, and convert leads—at scale.",
  keywords: ["LinkedIn", "growth", "AI", "automation", "lead generation", "content strategy", "personal branding"],
  authors: [{ name: "ALeadMate" }],
  openGraph: {
    title: "ALeadMate - Stop Using Tools. Enter the System.",
    description: "Build your authority, automate your pillars, and convert leads—at scale.",
    type: "website",
    url: "https://aleadmate.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "ALeadMate - The System for Modern Growth",
    description: "Build your authority, automate your pillars, and convert leads—at scale.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-[#0a0a0a] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
