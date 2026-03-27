import type { Metadata } from "next";
import "./globals.css";
import Link from 'next/link';
import { AppProvider } from '@/lib/AppContext';
import { Navbar } from '@/app/components/Navbar'; // I'll extract navbar to a client component since it needs use client for context

export const metadata: Metadata = {
  title: "Mis Recetas",
  description: "Share your culinary vision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-surface text-on-surface">
        <AppProvider>
          <Navbar />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
