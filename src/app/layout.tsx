import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRIDENT Advanced Dental Care | Kukatpally, Hyderabad",
  description:
    "Experience world-class dental treatments at Trident Advanced Dental Care, Kukatpally. Specializing in pain-free tooth restorations, invisible aligners, and CBCT 3D diagnostics.",
  keywords: [
    "dental clinic kukatpally",
    "dentist hyderabad",
    "clear aligners hyderabad",
    "best dental clinic kukatpally",
    "teeth whitening hyderabad",
    "trident advanced dental",
  ],
  authors: [{ name: "Trident Advanced Dental Team" }],
  openGraph: {
    title: "TRIDENT Advanced Dental Care | Kukatpally, Hyderabad",
    description:
      "World-class dental treatments utilizing digital 3D scans and state-of-the-art operatory technology.",
    url: "https://tridentdental.com",
    siteName: "Trident Advanced Dental",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
