import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn, withBase } from "@/lib/utils";

type Props = {
  /** Resultado de resolveImage(); null exibe placeholder. */
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  label?: string;
};

/** Imagem com preenchimento do container pai (position: relative). */
export function Photo({ src, alt, sizes, priority, className, imgClassName, label = "Foto ilustrativa" }: Props) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (imagem a ser adicionada)`}
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand via-ivory to-sand-deep/60 text-champagne",
          className,
        )}
      >
        <ImageIcon className="size-7" strokeWidth={1.2} />
        <span className="px-4 text-center text-[0.65rem] font-medium uppercase tracking-[0.22em]">{label}</span>
      </div>
    );
  }
  return (
    <Image
      src={withBase(src)}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={80}
      className={cn("object-cover", imgClassName, className)}
    />
  );
}
