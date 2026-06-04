import "@boreal-ui/next/globals.css";
import type { Metadata } from "next";
import "./globals.css";
import BorealProvider from "./boreal-provider";

export const metadata: Metadata = {
  title: "Boreal UI Next Setup",
  description: "Basic setup for Boreal UI with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BorealProvider>{children}</BorealProvider>
      </body>
    </html>
  );
}
