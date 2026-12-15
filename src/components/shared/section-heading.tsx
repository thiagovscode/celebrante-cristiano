import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", tone = "dark", id, className }: Props) {
  return (
    <Reveal className={cn("mb-14 max-w-3xl sm:mb-20", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow mb-5", tone === "light" && "text-champagne-soft")}>{eyebrow}</p>
      <h2 id={id} className={cn("text-4xl sm:text-5xl lg:text-6xl", tone === "light" ? "text-ivory" : "text-olive-deep")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-6 text-lg", tone === "light" ? "text-ivory/75" : "text-graphite-soft")}>{description}</p>
      )}
    </Reveal>
  );
}
