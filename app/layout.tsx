import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaCode AI — Intelligent Code Review",
  description: "Review, understand, and improve your code with NovaCode AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
