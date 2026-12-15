import { BookOpen, HeartHandshake, Leaf, MessageCircleHeart, Scale } from "lucide-react";
import { Photo } from "@/components/shared/photo";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";
import { resolveImage } from "@/lib/images";

const values = [
  { icon: BookOpen, title: "Fé cristã", text: "Princípios e palavras de fé como base de cada cerimônia." },
  { icon: HeartHandshake, title: "Compromisso com a família", text: "O casamento como alicerce de uma nova história." },
  { icon: Leaf, title: "Respeito à história de cada casal", text: "Nenhuma cerimônia é igual à outra." },
  { icon: MessageCircleHeart, title: "Sensibilidade na condução", text: "Emoção na medida certa, com leveza e acolhimento." },
  { icon: Scale, title: "Responsabilidade e profissionalismo", text: "Pontualidade, clareza e respeito às normas aplicáveis." },
];

const credentials = [
  ["Formação", siteConfig.profile.education],
  ["Experiência", siteConfig.profile.experience],
  ["Cerimônias", siteConfig.profile.ceremonies],
  ["Credenciais", siteConfig.profile.credentials],
];

export function About() {
  const photo = resolveImage("/images/about/about.jpg");
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="section-y">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-md bg-sand">
            <Photo src={photo} alt="Cristiano, celebrante cristão e Juiz de Paz (foto ilustrativa)" sizes="(min-width:1024px) 40vw, 90vw" label="Foto do celebrante" />
          </div>
          <div aria-hidden className="absolute -bottom-5 -right-3 -z-10 h-full w-full rounded-t-[10rem] rounded-b-md border border-champagne/50 sm:-right-6" />
          <p className="mt-8 text-xs uppercase tracking-[0.22em] text-graphite-soft">Foto ilustrativa — substituir pela foto real</p>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-12">
          <Reveal>
            <p className="eyebrow mb-5">Sobre o celebrante</p>
            <h2 id="sobre-title" className="text-4xl text-olive-deep sm:text-5xl lg:text-6xl">
              Mais do que celebrar uma união, <em className="font-normal italic text-champagne">testemunhar uma história.</em>
            </h2>
            <p className="mt-8 text-lg text-graphite-soft">
              Cada casal chega com uma história única, e ela merece ser ouvida antes de ser celebrada. Cristiano conduz cada cerimônia com escuta atenta, palavras cuidadosas e a serenidade de quem entende a importância do momento.
            </p>
            <p className="editable mt-5 inline-block text-base">{siteConfig.profile.story}</p>
          </Reveal>

          <ul className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="list-none">
              <Reveal delay={i * 0.07} y={18} className="flex gap-4">
                <div className="flex gap-4">
                  <Icon className="mt-1 size-6 shrink-0 text-champagne" strokeWidth={1.3} aria-hidden />
                  <span>
                    <strong className="block font-serif text-xl font-medium text-olive-deep">{title}</strong>
                    <span className="text-[0.95rem] text-graphite-soft">{text}</span>
                  </span>
                </div>
              </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-14">
            <dl className="grid grid-cols-2 gap-6 border-t border-graphite/15 pt-8 sm:grid-cols-4">
              {credentials.map(([term, value]) => (
                <div key={term}>
                  <dt className="eyebrow mb-2 !text-[0.65rem]">{term}</dt>
                  <dd className="text-sm"><span className="editable">{value}</span></dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
