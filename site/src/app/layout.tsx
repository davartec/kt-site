import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

// A fonte da logo é a única da página: títulos, texto e rótulos.
const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const title = "kt. · A gente cuida da migração";
const description =
  "Conectores que preservam o contrato de API de crédito e Pix. Confiança de banco, ritmo de startup.";
const siteUrl = "https://kttech.io/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "kt.",
    title,
    description,
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
