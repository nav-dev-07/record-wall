import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Record Wall",
};

// Only wraps Next's own pages (such as the 404); the site itself is public/record-wall.html.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
