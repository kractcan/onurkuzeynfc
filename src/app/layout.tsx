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
      <body className="antialiased min-h-screen bg-black">
        {children}
      </body>
    </html>
  );
}
