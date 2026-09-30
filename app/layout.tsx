import type { Metadata } from "next";
import "./globals.css";
import "./desk.css";

export const metadata: Metadata = {
  title: "Rental Desk | East Valley",
  description: "Compare rental leads, verify costs, and plan a September 23 move.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
