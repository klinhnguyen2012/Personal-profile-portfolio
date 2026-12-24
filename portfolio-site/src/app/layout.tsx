import type { Metadata } from "next";
import "../styles/globals.css";
import ScrollReveals from "../components/ScrollReveals";

export const metadata: Metadata = {
  title: "Khanh Linh Nguyen — Product Manager & Business Analyst",
  description: "An interactive portfolio of Khanh Linh Nguyen.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/shared/favicon.svg",
    shortcut: "/shared/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased"><ScrollReveals />{children}</body>
    </html>
  );
}
