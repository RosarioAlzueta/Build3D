import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-syne",
});

const ibm = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "BUILD.3D — Repuestos y fabricación 3D",
  description:
    "Diseño y fabricación 3D. Repuestos, prototipos y piezas a medida. Entrega en 48hs a todo el país.",
  icons: {
    icon: "/build3d_favicon.svg",
    shortcut: "/build3d_favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${syne.variable} ${ibm.variable}`}>
      <body>
        <PageTransition>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppFAB />
        </PageTransition>
      </body>
    </html>
  );
}
