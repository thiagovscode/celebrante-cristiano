import { Mail, MapPin } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/icons";
import { QuoteForm } from "@/components/forms/quote-form";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const rows = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: siteConfig.whatsapp.display, href: buildWhatsAppUrl(), external: true },
  { icon: InstagramIcon, label: "Instagram", value: `@${siteConfig.instagram.handle}`, href: siteConfig.instagram.url, external: true },
  { icon: Mail, label: "E-mail", value: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false },
  { icon: MapPin, label: "Região de atendimento", value: siteConfig.location.serviceArea, href: undefined, external: false },
];

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="section-y bg-sand/60">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-5">Contato</p>
          <h2 id="contato-title" className="text-4xl text-olive-deep sm:text-5xl">
            Vamos conversar sobre a sua cerimônia
          </h2>
          <ul className="mt-10 space-y-6">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-start gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-champagne/50 text-champagne">
                  <Icon className="size-5" strokeWidth={1.4} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-graphite-soft">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="break-all text-lg text-graphite transition-colors hover:text-olive"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-lg text-graphite">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <p className="editable mt-8 inline-block text-sm">Contatos de exemplo — configure em src/config/site.ts</p>
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-7">
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
