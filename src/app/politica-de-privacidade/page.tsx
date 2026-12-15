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
        <p className="editable mt-6 inline-block text-sm">
          [EDITAR] Modelo básico. Revise com um profissional jurídico antes de publicar e preencha os dados do controlador.
        </p>
        <div className="mt-10 space-y-8 text-lg text-graphite-soft [&_h2]:mb-3 [&_h2]:text-3xl [&_h2]:text-olive-deep [&_ul]:list-disc [&_ul]:pl-6">
          <section>
            <h2>1. Quem somos</h2>
            <p>
              Este site pertence a {siteConfig.name}, celebrante e Juiz de Paz. Contato: {siteConfig.email}.
            </p>
          </section>
          <section>
            <h2>2. Dados que tratamos</h2>
            <p>
              Ao usar o formulário de orçamento, você informa nome, nome do(a) parceiro(a) (opcional), tipo de cerimônia, data prevista, cidade/local e mensagem. Esses dados <strong>não são armazenados em servidores deste site</strong>: eles são usados apenas para montar uma mensagem que é aberta no seu WhatsApp, para você enviar ao Cristiano.
            </p>
          </section>
          <section>
            <h2>3. Finalidade e base legal</h2>
            <p>Responder ao seu pedido de orçamento e conversar sobre a cerimônia, com base no seu consentimento e na execução de procedimentos preliminares a um contrato (LGPD, art. 7º).</p>
          </section>
          <section>
            <h2>4. Cookies e serviços de terceiros</h2>
            <p>
              Este site <strong>não utiliza cookies de rastreamento, publicidade ou analytics</strong>. Ao clicar em links externos (como WhatsApp ou Instagram) ou enviar uma mensagem pelo formulário, você é direcionado à respectiva plataforma, onde os dados passam a ser tratados conforme os termos e políticas de privacidade dela.
            </p>
          </section>
          <section>
            <h2>5. Compartilhamento e retenção</h2>
            <p>Não vendemos nem compartilhamos seus dados. As conversas no WhatsApp são mantidas apenas pelo tempo necessário ao atendimento.</p>
          </section>
          <section>
            <h2>6. Seus direitos</h2>
            <p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização ou exclusão dos seus dados, entre outros direitos previstos na LGPD, entrando em contato pelo e-mail acima.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
