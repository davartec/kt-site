import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${display.variable} ${body.variable} ${mono.variable} h-full bg-paper antialiased`}
    >
      <body className="relative min-h-full bg-paper font-body text-ink">
        <div className="haze" aria-hidden>
          <span className="haze__blob haze__blob--a" />
          <span className="haze__blob haze__blob--b" />
          <span className="haze__blob haze__blob--c" />
          <span className="haze__blob haze__blob--d" />
          <span className="haze__veil" />
        </div>
        <div className="grain" aria-hidden />
        <div className="relative z-[1]">{children}</div>
      </body>
    </html>
  );
}
