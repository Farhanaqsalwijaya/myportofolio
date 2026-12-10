import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "frhnaql - Software Developer",
  description: "Personal portfolio of Farhan Aqsal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}