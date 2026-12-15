import { siteConfig } from "@/config/site";
import { faq } from "@/data/faq";

/** Dados estruturados Schema.org: negócio local/serviço profissional + FAQ. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#business`,
        name: `${siteConfig.name} — ${siteConfig.title}`,
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}/images/hero/hero.jpg`,
        telephone: `+${siteConfig.whatsapp.number}`,
        email: siteConfig.email,
        sameAs: [siteConfig.instagram.url],
        areaServed: siteConfig.location.serviceArea,
        address: { "@type": "PostalAddress", addressLocality: siteConfig.location.city, addressRegion: siteConfig.location.region, addressCountry: "BR" },
        serviceType: ["Celebrante de casamento", "Casamento cristão", "Casamento civil", "Casamento civil em diligência", "Renovação de votos"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
