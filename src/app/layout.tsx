import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

const title = `${profile.name} - ${profile.role}`;
export const metadata: Metadata = {
  title,
  description: profile.pitch,
  openGraph: { title, description: profile.pitch, type: "website" },
  twitter: { card: "summary", title, description: profile.pitch },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2a2522" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
