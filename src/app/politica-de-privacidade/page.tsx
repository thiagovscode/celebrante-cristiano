import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como tratamos seus dados pessoais, em conformidade com a LGPD (Lei nº 13.709/2018).",
  alternates: { canonical: `${siteConfig.url}/politica-de-privacidade/` },
};

export default function PrivacyPage() {
  return (
    <>
      <Header solid />
      <main id="conteudo" className="container-x max-w-3xl pb-28 pt-36">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="text-5xl text-olive-deep sm:text-6xl">Política de Privacidade</h1>
        <p className="mt-4 text-sm text-graphite-soft">
          Em conformidade com a Lei Geral de Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018).
        </p>
        <div className="mt-10 space-y-8 text-lg text-graphite-soft [&_h2]:mb-3 [&_h2]:text-3xl [&_h2]:text-olive-deep [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
          <section>
            <h2>1. Responsável pelo tratamento</h2>
            <p>
              Este site institucional é mantido por <strong>{siteConfig.name}</strong> ({siteConfig.title}), responsável pelo tratamento dos dados eventualmente enviados pelos visitantes. Para dúvidas ou solicitações relacionadas à privacidade, entre em contato pelo e-mail{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-2 hover:text-olive">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2>2. Quais dados são informados e como são usados</h2>
            <p>
              Ao preencher o formulário de solicitação de orçamento, você pode informar nome, nome do(a) parceiro(a) (opcional), tipo de cerimônia, data prevista, cidade/local do evento e mensagem adicional.
            </p>
            <p className="mt-3">
              Esses dados <strong>não são gravados nem armazenados em banco de dados ou servidores deste site</strong>. Eles são utilizados exclusivamente no seu navegador para montar uma mensagem pré-preenchida e abrir a conversa diretamente no WhatsApp.
            </p>
          </section>
          <section>
            <h2>3. Finalidade e base legal</h2>
            <p>
              As informações enviadas por você pelo WhatsApp ou por e-mail são usadas apenas para responder ao seu pedido de orçamento, esclarecer dúvidas e planejar a cerimônia solicitada, com fundamento no seu consentimento e na execução de procedimentos preliminares relacionados a contrato (art. 7º, incisos I e V, da LGPD).
            </p>
          </section>
          <section>
            <h2>4. Cookies e serviços de terceiros</h2>
            <p>
              Este site <strong>não utiliza cookies de rastreamento, publicidade ou analytics</strong>. Ao clicar em links externos (como WhatsApp ou Instagram) ou enviar uma mensagem pelo formulário, você é direcionado à respectiva plataforma, onde os dados passam a ser tratados conforme os termos e políticas de privacidade dela.
            </p>
          </section>
          <section>
            <h2>5. Compartilhamento e tempo de retenção</h2>
            <p>
              Não vendemos, alugamos nem compartilhamos seus dados pessoais com terceiros para fins comerciais. As mensagens trocadas no WhatsApp ou por e-mail são mantidas apenas pelo período necessário ao atendimento, à prestação do serviço ou ao cumprimento de eventuais obrigações legais.
            </p>
          </section>
          <section>
            <h2>6. Direitos do titular</h2>
            <p>Nos termos da LGPD, você pode solicitar a qualquer momento:</p>
            <ul className="mt-3">
              <li>confirmação da existência de tratamento e acesso aos seus dados;</li>
              <li>correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
              <li>revogação do consentimento, quando aplicável.</li>
            </ul>
            <p className="mt-3">
              Para exercer qualquer um desses direitos, basta enviar um e-mail para{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-2 hover:text-olive">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2>7. Atualizações desta política</h2>
            <p>
              Esta política pode ser atualizada periodicamente para refletir eventuais melhorias no site ou mudanças na legislação aplicável. A versão vigente estará sempre disponível nesta página.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
