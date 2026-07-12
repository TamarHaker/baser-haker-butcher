import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { CartProvider } from "@/contexts/CartContext";

export const metadata: Metadata = {
  title: "בשר הקר - קצביית כשרה מובחרת",
  description: "אתר הזמנות מקוון לקצביית בשר הקר - בשר איכותי ומוצרי מזון טריים עם הכשר מהודר",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-screen bg-gray-50">
        <CartProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
