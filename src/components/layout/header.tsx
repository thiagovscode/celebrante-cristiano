"use client";

import Link from "next/link";
import { useScrolled } from "@/hooks/use-scrolled";
import { useActiveSection } from "@/hooks/use-active-section";
import { Navigation } from "@/components/layout/navigation";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Em páginas internas (sem hero escuro), passe solid para manter o cabeçalho claro desde o topo. */
export function Header({ solid = false }: { solid?: boolean }) {
  const scrolled = useScrolled();
  const active = useActiveSection(navigation.map((n) => n.href.slice(1)));
  const light = !scrolled && !solid;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-soft",
        light ? "bg-transparent" : "bg-ivory/85 shadow-[0_1px_0_rgba(42,42,40,0.08)] backdrop-blur-xl",
      )}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between lg:h-20">
        <Link href="/" aria-label={`${siteConfig.name} — ${siteConfig.title}, início`} className="leading-none">
          <span className={cn("block font-serif text-[1.75rem] tracking-tight transition-colors duration-500", light ? "text-ivory" : "text-olive-deep")}>
            {siteConfig.name}
          </span>
          <span className={cn("mt-1 block text-[0.6rem] uppercase tracking-[0.3em] transition-colors duration-500", light ? "text-ivory/70" : "text-champagne")}>
            Celebrante · Juiz de Paz
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <Navigation active={active} tone={light ? "light" : "dark"} />
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink size="sm" className="hidden sm:inline-flex" label="WhatsApp" />
          <MobileMenu light={light} active={active} />
        </div>
      </div>
    </header>
  );
}
