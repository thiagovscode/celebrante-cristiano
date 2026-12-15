import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/providers";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { siteConfig } from "@/config/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost", display: "swap" });

const ogImage = `${siteConfig.url}/images/hero/hero.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.title} | Casamento Cristão e Civil — ${siteConfig.name}`,
    template: `%s | ${siteConfig.name} — ${siteConfig.title}`,
  },
  description: siteConfig.description,
  keywords: [
    "celebrante de casamento",
    "celebrante cristão",
    "juiz de paz",
    "casamento civil fora do cartório",
    "casamento civil em diligência",
    "celebrante para casamento cristão",
    "renovação de votos",
    `celebrante de casamento ${siteConfig.location.city}`,
  ],
  authors: [{ name: siteConfig.name }],
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: `${siteConfig.name} — ${siteConfig.title}`,
    title: "Cada história de amor merece uma celebração especial",
    description: "Celebrante Cristão e Juiz de Paz. Cerimônias marcadas pela fé, pelo amor e pela emoção.",
    url: `${siteConfig.url}/`,
    images: [{ url: ogImage, width: 1920, height: 1080, alt: "Cerimônia de casamento ao ar livre" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: "Casamento cristão, civil, em diligência, renovação de votos e cerimônias personalizadas.",
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-olive px-5 py-3 text-ivory focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Providers>
          {children}
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
