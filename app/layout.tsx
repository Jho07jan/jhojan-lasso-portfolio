import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Jhojan Lasso | Productor Multimedia & Desarrollador Web / UX/UI",
  description:
    "Portafolio premium de Jhojan Lasso, estudiante de producción multimedia enfocado en desarrollo web, UX/UI, edición de video y tecnología creativa.",
  keywords: [
    "Jhojan Lasso",
    "Productor Multimedia",
    "Desarrollador Web",
    "Diseño UX/UI",
    "Diseño Web",
    "Edición de Video",
    "Tecnología Creativa"
  ],
  openGraph: {
    title: "Jhojan Lasso | Productor Multimedia & Desarrollador Web / UX/UI",
    description:
      "Experiencias digitales a través de diseño, producción multimedia, narrativa visual y tecnologías emergentes.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
