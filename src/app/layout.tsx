import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Manrope } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ToastStack } from "@/components/ui/ToastStack";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FRAMEWORK — Where the next generation of cinema meets opportunity",
  description:
    "A Moroccan cinema networking platform connecting emerging filmmakers and independent producers through practical micro-demos, original scripts and open calls.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-ink text-ivory antialiased">
        <AppProvider>
          <Navbar />
          {children}
          <Footer />
          <ToastStack />
        </AppProvider>
      </body>
    </html>
  );
}
