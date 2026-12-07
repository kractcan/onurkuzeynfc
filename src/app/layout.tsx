import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hızlı Bağlantı",
  description: "İşletme bağlantıları ve bilgileri",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {children}
      </body>
    </html>
  );
}
