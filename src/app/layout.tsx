import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mahir Belim | Operations Executive & Digital Operations",
  description:
    "Portfolio of Mahir Belim, an Operations Executive focused on process improvement, digital operations, automation, project coordination and technology-enabled workflows.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  keywords: [
    "Mahir Belim",
    "Operations Executive",
    "Talent Flow Technologies",
    "Process Improvement",
    "Automation",
    "Project Coordination",
    "Digital Operations",
    "CRM Workflows",
    "Ahmedabad Operations",
    "Business Systems",
  ],
  authors: [{ name: "Mahir Belim" }],
  creator: "Mahir Belim",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mahirbelim.com",
    title: "Mahir Belim | Operations Executive & Digital Operations",
    description:
      "Operations Executive with a technical background who turns complex operations into simple, scalable systems.",
    siteName: "Mahir Belim Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahir Belim | Operations Executive & Digital Operations",
    description:
      "Operations Executive focused on process improvement, digital operations, automation, and technology-enabled workflows.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-[#08090A] text-slate-100 selection:bg-blue-600/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
