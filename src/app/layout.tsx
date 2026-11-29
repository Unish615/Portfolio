import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { BackToTop } from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Unish Gautam | Aspiring Full-Stack Developer",
  description:
    "Hi, I'm Unish Gautam, an aspiring Full-Stack Developer and BSc (Hons) Computing student at Softwarica College, Kathmandu. Explore my personal projects, technical skills, and capabilities.",
  keywords: [
    "Unish Gautam",
    "Portfolio",
    "Full-Stack Developer",
    "Softwarica College",
    "Kathmandu Nepal",
    "React",
    "Node.js",
    "Next.js",
    "Web Developer",
  ],
  authors: [{ name: "Unish Gautam", url: "https://github.com/Unish615" }],
  openGraph: {
    title: "Unish Gautam | Aspiring Full-Stack Developer",
    description:
      "Modern, premium personal portfolio of Unish Gautam, computing student and developer based in Kathmandu, Nepal.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unish Gautam | Aspiring Full-Stack Developer",
    description:
      "Modern, premium personal portfolio of Unish Gautam, computing student and developer based in Kathmandu, Nepal.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D12",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased selection:bg-violet-500/30 selection:text-violet-200 overflow-x-hidden transition-colors duration-200">
        <ThemeProvider>
          <ScrollProgress />
          <CustomCursor />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
