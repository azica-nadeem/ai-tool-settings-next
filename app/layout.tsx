import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Tool Settings",
  description: "AI Tool Settings Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="flex flex-wrap gap-4 p-4 border-b">
          <a href="/" className="hover:underline">
            Home
          </a>

          <a href="/dashboard" className="hover:underline">
            Dashboard
          </a>

          <a href="/settings" className="hover:underline">
            Settings
          </a>

          <a href="/profile" className="hover:underline">
            Profile
          </a>

          <a href="/health" className="hover:underline">
            Health
          </a>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}