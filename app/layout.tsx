import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amigos IT Services | Reliable IT Support in Accra",
  description:
    "Responsive IT support for homes and businesses in Accra, including networking, website development, hardware, printers, CCTV and digital marketing.",
  openGraph: {
    title: "Amigos IT Services | Reliable IT Support in Accra",
    description:
      "Responsive IT support for homes and businesses in Accra, including networking, website development, hardware, printers, CCTV and digital marketing.",
    siteName: "Amigos IT Services",
    locale: "en_GH",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Amigos IT Services | Reliable IT Support in Accra",
    description:
      "Responsive IT support for homes and businesses in Accra, including networking, website development, hardware, printers, CCTV and digital marketing.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
