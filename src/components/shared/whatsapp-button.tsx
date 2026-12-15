"use client";

import { motion } from "motion/react";
import { WhatsAppIcon } from "@/components/shared/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Botão flutuante, visível em toda a navegação. */
export function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com Cristiano no WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 flex h-14 items-center gap-3 rounded-full bg-wa px-4 text-white shadow-[0_14px_34px_-10px_rgba(31,138,82,0.7)] sm:h-16 sm:px-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-wa/30 [animation-duration:3s] motion-reduce:hidden" />
      <WhatsAppIcon className="size-7 shrink-0 sm:size-7" />
      <span className="hidden leading-tight sm:block">
        <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-white/80">Fale agora</span>
        <span className="block text-[0.95rem]">Converse com Cristiano</span>
      </span>
    </motion.a>
  );
}
