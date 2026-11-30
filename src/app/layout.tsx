import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "City Living Trelleborg — Historic Character & Modern Stays",
  description:
    "A unique stay in Trelleborg where historic character meets contemporary comfort. Thoughtfully designed rooms and suites in the heart of Trelleborg.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F6F4F0] text-[#1A1918] antialiased selection:bg-[#1A1918] selection:text-[#F6F4F0]">
        {children}
      </body>
    </html>
  );
}
