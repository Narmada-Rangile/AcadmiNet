import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AcademiNet — The Academic Social Network",
  description:
    "LinkedIn meets Instagram, built exclusively for academic India. Your academic identity — verified, portable, and permanent. Connect with 40M+ students and professors.",
  keywords: [
    "academic networking",
    "student social network",
    "India education",
    "research collaboration",
    "verified academic profiles",
  ],
  openGraph: {
    title: "AcademiNet — The Academic Social Network",
    description:
      "Your academic identity — verified, portable, and permanent.",
    type: "website",
    url: "https://academinet.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
