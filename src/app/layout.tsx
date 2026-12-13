import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Esewi Osarugue Sandra — Computer Engineering Portfolio",
  description:
    "Personal portfolio and technical notebook of Esewi Osarugue Sandra, Computer Engineering student at the University of Benin (UNIBEN). Exploring software engineering, applied AI, and data analysis.",
  keywords: [
    "Esewi Sandra",
    "Esewi Osarugue Sandra",
    "Computer Engineering",
    "University of Benin",
    "UNIBEN",
    "Software Engineering",
    "Data Analysis",
    "Applied AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans antialiased bg-paper-archive text-ink min-h-screen flex flex-col selection:bg-oxide selection:text-paper-archive">
        <MotionProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
