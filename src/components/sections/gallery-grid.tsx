"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Photo } from "@/components/shared/photo";
import { Reveal } from "@/components/shared/reveal";
import { cn, withBase } from "@/lib/utils";
import type { GalleryItem } from "@/types";

type Item = GalleryItem & { resolvedSrc: string | null };

const layoutClass: Record<GalleryItem["layout"], string> = {
  tall: "row-span-2 md:col-span-2 md:row-span-3",
  wide: "row-span-2 md:col-span-4 md:row-span-2",
  square: "md:col-span-2 md:row-span-1",
  panorama: "col-span-2 md:col-span-6 md:row-span-2",
};

export function GalleryGrid({ items }: { items: Item[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = index !== null ? items[index] : undefined;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const [touchX, setTouchX] = useState<number | null>(null);

  return (
    <>
      <ul className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-6 md:gap-4">
        {items.map((item, i) => (
          <li key={item.id} className={cn("min-h-0", layoutClass[item.layout])}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ampliar imagem: ${item.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-md bg-sand"
              >
                <div className="absolute inset-0 transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.06]">
                  <Photo src={item.resolvedSrc} alt={item.alt} sizes="(min-width:768px) 50vw, 50vw" />
                </div>
                <span className="absolute inset-0 bg-olive-deep/0 transition-colors duration-500 group-hover:bg-olive-deep/25" />
                {item.video && (
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-14 place-items-center rounded-full bg-ivory/90 text-olive-deep">
                      <Play className="size-5 translate-x-0.5" fill="currentColor" />
                    </span>
                  </span>
                )}
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent
          className="flex h-[88dvh] max-w-5xl flex-col bg-olive-deep p-3 text-ivory sm:p-5"
          onTouchStart={(e) => setTouchX(e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            const end = e.changedTouches[0]?.clientX;
            if (touchX !== null && end !== undefined && Math.abs(end - touchX) > 50) go(end < touchX ? 1 : -1);
            setTouchX(null);
          }}
        >
          <DialogTitle className="sr-only">Galeria de cerimônias</DialogTitle>
          <DialogDescription className="sr-only">Use as setas do teclado ou os botões para navegar.</DialogDescription>
          {current && (
            <>
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg">
                {current.video ? (
                  <video key={current.video} src={withBase(current.video)} controls playsInline className="size-full object-contain" />
                ) : (
                  <Photo src={current.resolvedSrc} alt={current.alt} sizes="100vw" imgClassName="object-contain" />
                )}
              </div>
              <p className="pt-3 text-center text-sm text-ivory/80">
                {current.alt} <span className="text-ivory/50">· {(index ?? 0) + 1}/{items.length}</span>
              </p>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-olive-deep transition hover:bg-white"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-olive-deep transition hover:bg-white"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
