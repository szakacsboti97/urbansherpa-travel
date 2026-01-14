import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: "Urban Sherpa Travel - Kalandtúrák és Csoportos Utazások",
    template: "%s | Urban Sherpa Travel",
  },
  description:
    "Fedezd fel a világ legszebb helyeit velünk! Csoportos kalandtúrák, túrázás, természetjárás professzionális túravezetőkkel.",
  keywords: [
    "kalandtúra",
    "csoportos utazás",
    "túra",
    "természetjárás",
    "utazási iroda",
    "kirándulás",
  ],
  authors: [{ name: "Urban Sherpa Travel" }],
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: "Urban Sherpa Travel",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
