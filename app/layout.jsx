import { Inter } from "next/font/google";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { AOSInitializer } from "@/components/AOSInitializer";
import { BackToTop } from "@/components/layout/back-to-top";
import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Huurbaken | Sell your rented property directly",
    template: "%s | Huurbaken",
  },
  description:
    "Huurbaken buys rented homes and buildings directly from their owners. Share your property details and receive a clear, fair offer.",
};

export const viewport = {
  themeColor: "#234E52",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-sand font-sans text-ink antialiased">
        <AOSInitializer />
        <LanguageProvider>{children}</LanguageProvider>
        <BackToTop />
      </body>
    </html>
  );
}