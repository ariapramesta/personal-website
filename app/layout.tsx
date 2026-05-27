import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aria Pramesta — Software Engineer",
  description:
    "Personal website of Aria Pramesta, a fullstack software engineer based in Bandung, Indonesia. Specialising in web development, user interfaces, and distributed systems.",
  authors: [{ name: "Aria Pramesta" }],
  keywords: [
    "Aria Pramesta",
    "Software Engineer",
    "Fullstack Developer",
    "Web Development",
    "Next.js",
    "TypeScript",
    "React",
    "Bandung",
    "Indonesia",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Aria Pramesta — Software Engineer",
    description:
      "Fullstack software engineer based in Bandung, Indonesia. Building clean interfaces and reliable systems.",
    siteName: "Aria Pramesta",
  },
  twitter: {
    card: "summary",
    title: "Aria Pramesta — Software Engineer",
    description:
      "Fullstack software engineer based in Bandung, Indonesia. Building clean interfaces and reliable systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
