import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "cristao",
    title: "Casamento Cristão",
    summary:
      "Cerimônias conduzidas com princípios cristãos, mensagens bíblicas, palavras de fé e valorização do compromisso matrimonial.",
    image: "/images/services/cristao.jpg",
    imageAlt: "Altar rústico com livro aberto e flores brancas",
    details: [
      "Uma cerimônia em que a fé é o fio condutor: leituras e mensagens bíblicas escolhidas com o casal, palavras de bênção, oração (se desejado) e a valorização do compromisso assumido diante de Deus, da família e dos amigos.",
      "O roteiro é conversado antes do grande dia, para que cada momento faça sentido para vocês, com delicadeza e sem excessos.",
    ],
    note: "A cerimônia cristã, por si só, não substitui o casamento civil. Converse sobre as opções de ato civil.",
  },
  {
    id: "civil",
    title: "Casamento Civil",
    summary:
      "Atuação como Juiz de Paz na celebração do casamento civil, conforme as autorizações e normas aplicáveis.",
    image: "/images/services/civil.jpg",
    imageAlt: "Mãos assinando certidão de casamento ao lado de alianças",
    details: [
      "O Juiz de Paz é a autoridade responsável por celebrar o casamento civil, dentro das atribuições legais e territoriais aplicáveis.",
      "O casamento civil segue etapas próprias, como a habilitação no cartório de registro civil. Orientamos o casal sobre o caminho geral, mas prazos, documentos e regras são definidos pelo cartório e pela legislação vigente.",
    ],
    note: "Não há garantias jurídicas neste site: confirme sempre os requisitos com o cartório responsável.",
  },
  {
    id: "diligencia",
    title: "Casamento Civil em Diligência",
    summary:
      "A possibilidade de realizar o casamento civil fora do cartório, mediante os procedimentos e autorizações necessários.",
    image: "/images/services/diligencia.jpg",
    imageAlt: "Pequena cerimônia em jardim com arco floral",
    details: [
      "A diligência permite que o casamento civil aconteça fora das dependências do cartório, como em uma chácara, espaço de eventos ou residência, no local combinado com o casal.",
      "A autorização, a disponibilidade de data, as taxas e os procedimentos dependem do cartório e da comarca. Recomenda-se consultar o cartório com antecedência.",
    ],
    note: "As regras variam conforme o cartório e a comarca.",
  },
  {
    id: "renovacao",
    title: "Renovação de Votos",
    summary:
      "Celebrações especiais para casais que desejam reafirmar seus votos e celebrar a história construída juntos.",
    image: "/images/services/renovacao.jpg",
    imageAlt: "Casal de mãos dadas ao pôr do sol",
    details: [
      "Um momento para olhar para trás com gratidão e olhar adiante com esperança: votos renovados, memórias compartilhadas e a presença de quem vocês amam.",
      "Pode ser íntima, só entre os dois, ou uma grande celebração em família. O formato é definido com vocês.",
    ],
  },
  {
    id: "personalizada",
    title: "Cerimônias Personalizadas",
    summary:
      "Cerimônias construídas de acordo com a história e as preferências dos noivos, quando esse serviço estiver disponível.",
    image: "/images/services/personalizada.jpg",
    imageAlt: "Mesa de cerimônia com votos escritos à mão e alianças",
    details: [
      "Textos, votos, rituais e símbolos criados a partir da história de vocês: como se conheceram, o que os une e o que desejam para o futuro.",
      "A disponibilidade deste serviço e o formato são combinados em conversa, de acordo com a agenda e com a proposta de cada cerimônia.",
    ],
  },
];
