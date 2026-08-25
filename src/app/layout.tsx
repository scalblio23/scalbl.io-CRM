import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "scalbl.io CRM",
  description: "Web-based CRM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <div className="flex">
          <Sidebar />
          <main className="min-h-screen flex-1 bg-white">{children}</main>
        </div>
      </body>
    </html>
  );
}
