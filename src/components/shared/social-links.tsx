import { Mail } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/icons";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const linkClass =
  "grid size-11 place-items-center rounded-full border border-current/25 transition-all duration-500 hover:-translate-y-0.5 hover:border-champagne hover:text-champagne";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={`flex gap-3 ${className ?? ""}`}>
      <li>
        <a className={linkClass} href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <WhatsAppIcon className="size-5" />
        </a>
      </li>
      <li>
        <a className={linkClass} href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer me" aria-label="Instagram">
          <InstagramIcon className="size-5" />
        </a>
      </li>
      <li>
        <a className={linkClass} href={`mailto:${siteConfig.email}`} aria-label="E-mail">
          <Mail className="size-5" strokeWidth={1.5} />
        </a>
      </li>
    </ul>
  );
}
