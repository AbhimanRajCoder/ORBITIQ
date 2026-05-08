import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OrbitIQ — Space Intelligence Dashboard",
  description:
    "Real-time ISS tracking, space news intelligence, and AI-powered analytics. Monitor astronauts, satellite trajectories, and space technology news in one premium dashboard.",
  keywords: [
    "ISS tracking",
    "space dashboard",
    "astronauts",
    "space news",
    "satellite tracking",
    "NASA",
    "space analytics",
  ],
  authors: [{ name: "OrbitIQ Team" }],
  openGraph: {
    title: "OrbitIQ — Space Intelligence Dashboard",
    description:
      "Real-time ISS tracking, space news intelligence, and AI-powered analytics.",
    type: "website",
    siteName: "OrbitIQ",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrbitIQ — Space Intelligence Dashboard",
    description:
      "Real-time ISS tracking, space news intelligence, and AI-powered analytics.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#030014" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
