import { CalendarHeart, ClipboardList, MessageCircle, type LucideIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

type Step = { title: string; text: string; icon: LucideIcon | typeof WhatsAppIcon };

const steps: Step[] = [
  { title: "Primeiro contato", text: "O casal entra em contato pelo WhatsApp.", icon: WhatsAppIcon },
  { title: "Conversa inicial", text: "Entendimento das expectativas e necessidades.", icon: MessageCircle },
  { title: "Planejamento", text: "Definição dos detalhes da cerimônia.", icon: ClipboardList },
  { title: "Grande dia", text: "Realização da celebração.", icon: CalendarHeart },
];

export function Process() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="section-y relative overflow-hidden bg-olive text-ivory">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-champagne/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading id="como-title" tone="light" eyebrow="Como funciona" title="Simples, próximo e sem pressa" />
        <ol className="relative grid gap-12 md:grid-cols-4 md:gap-6">
          {/* linha conectora */}
          <span aria-hidden className="absolute left-7 top-7 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-champagne-soft/60 to-champagne-soft/10 md:left-[12.5%] md:right-[12.5%] md:top-7 md:h-px md:w-auto md:bg-gradient-to-r" />
          {steps.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="relative flex gap-6 md:block md:text-center">
              <Reveal delay={i * 0.12} className="flex gap-6 md:block">
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-champagne-soft/60 bg-olive text-champagne-soft md:mx-auto">
                  <Icon className="size-6" strokeWidth={1.3} />
                </span>
                <div className="md:mt-7">
                  <p className="text-xs uppercase tracking-[0.25em] text-champagne-soft">Etapa 0{i + 1}</p>
                  <h3 className="mt-2 text-3xl">{title}</h3>
                  <p className="mt-3 text-ivory/75 md:mx-auto md:max-w-[15rem]">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
