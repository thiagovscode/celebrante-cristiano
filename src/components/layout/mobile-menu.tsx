"use client";

import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Navigation } from "@/components/layout/navigation";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";
import { SocialLinks } from "@/components/shared/social-links";
import { siteConfig } from "@/config/site";

export function MobileMenu({ light, active }: { light: boolean; active: string | null }) {
  const [open, setOpen] = useState(false);
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger
        aria-label="Abrir menu"
        className={`grid size-12 place-items-center rounded-full transition-colors lg:hidden ${light ? "text-ivory" : "text-olive-deep"}`}
      >
        <Menu className="size-7" strokeWidth={1.4} />
      </DialogPrimitive.Trigger>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Content
              forceMount
              asChild
              aria-describedby={undefined}
              onCloseAutoFocus={(e) => e.preventDefault()}
            >
              <motion.div
                initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
                animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
                exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ivory px-6 pb-8 pt-5"
              >
                <div className="flex items-center justify-between">
                  <DialogPrimitive.Title className="font-serif text-2xl text-olive-deep">{siteConfig.name}</DialogPrimitive.Title>
                  <DialogPrimitive.Close aria-label="Fechar menu" className="grid size-12 place-items-center rounded-full text-olive-deep">
                    <X className="size-7" strokeWidth={1.4} />
                  </DialogPrimitive.Close>
                </div>
                <nav aria-label="Navegação principal" className="my-auto py-10">
                  <Navigation orientation="vertical" active={active} onNavigate={() => setOpen(false)} />
                </nav>
                <div className="space-y-6">
                  <WhatsAppLink size="lg" className="w-full" label="Fale pelo WhatsApp" />
                  <SocialLinks className="justify-center text-olive-deep" />
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
