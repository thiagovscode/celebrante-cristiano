"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Photo } from "@/components/shared/photo";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import type { Service } from "@/types";

type Item = Service & { resolvedImage: string | null };

export function ServicesGrid({ items }: { items: Item[] }) {
  const [selected, setSelected] = useState<Item | null>(null);

  return (
    <>
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-2">
        {items.map((s, i) => {
          // Composição editorial assimétrica: 3 + 2 (larga) em desktop
          const span = "";
          const offset = i % 2 === 1 ? "lg:translate-y-14" : "";
          return (
            <li key={s.id} className={`${span} ${offset}`}>
              <Reveal delay={(i % 2) * 0.1}>
                <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="group">
                  <div className={`relative overflow-hidden rounded-md bg-sand aspect-[4/3] lg:aspect-[16/11]`}>
                    <div className="absolute inset-0 transition-transform duration-[1200ms] ease-soft group-hover:scale-105">
                      <Photo src={s.resolvedImage} alt={s.imageAlt} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/35 to-transparent" />
                    <span className="absolute left-5 top-5 font-serif text-lg italic text-ivory">0{i + 1}</span>
                  </div>
                  <div className="pt-6">
                    <h3 className="text-3xl text-olive-deep">{s.title}</h3>
                    <p className="mt-3 text-graphite-soft">{s.summary}</p>
                    <button
                      type="button"
                      onClick={() => setSelected(s)}
                      className="group/btn mt-5 inline-flex min-h-11 items-center gap-2 border-b border-champagne pb-0.5 text-sm uppercase tracking-[0.18em] text-olive-deep transition-colors hover:text-champagne"
                    >
                      Saiba mais
                      <ArrowRight className="size-4 transition-transform duration-500 ease-soft group-hover/btn:translate-x-1.5" />
                    </button>
                  </div>
                </motion.article>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl p-0">
          {selected && (
            <>
              <div className="relative aspect-[16/8] bg-sand">
                <Photo src={selected.resolvedImage} alt={selected.imageAlt} sizes="672px" />
              </div>
              <div className="p-7 sm:p-10">
                <p className="eyebrow mb-3">Serviço</p>
                <DialogTitle className="font-serif text-4xl text-olive-deep">{selected.title}</DialogTitle>
                <DialogDescription className="sr-only">Detalhes sobre {selected.title}</DialogDescription>
                <div className="mt-5 space-y-4 text-graphite-soft">
                  {selected.details.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {selected.note && (
                  <p className="mt-6 border-l-2 border-champagne bg-sand/60 px-4 py-3 text-sm text-graphite-soft">{selected.note}</p>
                )}
                <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
                  <a
                    href="#contato"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelected(null);
                      setTimeout(() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }), 200);
                    }}
                  >
                    Solicitar orçamento
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
