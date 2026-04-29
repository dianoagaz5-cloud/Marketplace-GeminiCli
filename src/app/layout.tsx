import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AIAssistant from "@/components/shared/AIAssistant";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Marketplace d'Abord - La référence au Bénin",
  description: "Achetez et vendez des produits, services et ebooks au Bénin. Paiement sécurisé via MoMo, Moov et Celtiis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${outfit.variable}`}>
        <ThemeProvider>
          <Header />
          <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
            {children}
          </main>
          <AIAssistant />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
