import Link from "next/link";
import { footerServices, navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/shared/social-links";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  const col = "text-sm text-ivory/70 transition-colors hover:text-champagne-soft";
  return (
    <footer className="bg-olive-deep pt-20 text-ivory">
      <div className="container-x grid gap-14 pb-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-4xl">{siteConfig.name}</p>
          <p className="mt-2 text-[0.68rem] uppercase tracking-[0.3em] text-champagne-soft">{siteConfig.role}</p>
          <p className="mt-6 max-w-xs text-ivory/70">Cerimônias marcadas pela fé, pelo amor e pela emoção.</p>
          <SocialLinks className="mt-8 text-ivory" />
        </div>
        <nav aria-label="Rodapé: navegação">
          <h3 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.25em] text-champagne-soft">Navegação</h3>
          <ul className="space-y-3">
            {navigation.map((n) => (
              <li key={n.href}><Link className={col} href={`/${n.href}`}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Rodapé: serviços">
          <h3 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.25em] text-champagne-soft">Serviços</h3>
          <ul className="space-y-3">
            {footerServices.map((n) => (
              <li key={n.label}><Link className={col} href={`/${n.href}`}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.25em] text-champagne-soft">Contato</h3>
          <ul className="space-y-3">
            <li><a className={col} href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a className={col} href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer me">Instagram</a></li>
            <li><Link className={col} href="/politica-de-privacidade">Política de privacidade</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-6">
        <p className="container-x text-center text-xs text-ivory/50">
          © {year} {siteConfig.name} — {siteConfig.title}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
