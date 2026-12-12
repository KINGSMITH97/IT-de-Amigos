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
  title: "IT de AMIGOS | Reliable IT Support in Accra",
  description:
    "Practical IT support, networking, software, hardware, printers and digital marketing for businesses in Accra.",
  openGraph: {
    title: "IT de AMIGOS | Reliable IT Support in Accra",
    description:
      "Practical IT support, networking, software, hardware, printers and digital marketing for businesses in Accra.",
    siteName: "IT de AMIGOS",
    locale: "en_GH",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "IT de AMIGOS | Reliable IT Support in Accra",
    description:
      "Practical IT support, networking, software, hardware, printers and digital marketing for businesses in Accra.",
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
