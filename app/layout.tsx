import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GuyNextDoor",
  description: "A discreet marketplace for verified Sponsors and Talent.",
  icons: {
    icon: "/logo/WhatsApp_Image_2026-06-23_at_2.10.25_PM-removebg-preview.png",
    apple: "/logo/WhatsApp_Image_2026-06-23_at_2.10.25_PM-removebg-preview.png"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
