import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareerSphere | Professional Matchmaking & Insights",
  description: "Next-gen intelligent career platform for modern professionals and industry-leading recruiters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <main>{children}</main>
        <div className="glow-mesh" />
      </body>
    </html>
  );
}
