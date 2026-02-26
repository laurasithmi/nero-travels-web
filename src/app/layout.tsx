import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NERO Travels — Luxury Transfers & Car Rental",
  description: "Luxury Transfers • Rentals • Tours • Wedding Cars • Ticketing",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}