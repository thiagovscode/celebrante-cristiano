"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Photo } from "@/components/shared/photo";

/** Imagem do hero com parallax discreto. */
export function HeroMedia({ src, alt }: { src: string | null; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Photo src={src} alt={alt} sizes="100vw" priority label="Foto de destaque" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-olive-deep/70 via-olive-deep/25 to-olive-deep/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-olive-deep/55 via-transparent to-transparent" />
    </div>
  );
}
