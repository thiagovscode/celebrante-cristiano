import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { faq } from "@/data/faq";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-x max-w-4xl">
        <SectionHeading
          id="faq-title"
          eyebrow="Perguntas frequentes"
          title="Tire suas dúvidas"
          description="As respostas são orientações gerais. Procedimentos do casamento civil variam conforme o cartório, a comarca e a legislação vigente; confirme sempre com o cartório responsável."
        />
        <Reveal>
          <Accordion type="single" collapsible className="border-t border-graphite/15">
            {faq.map((item, i) => (
              <AccordionItem key={item.question} value={`item-${i}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
