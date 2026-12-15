export type NavItem = { label: string; href: string };

export type Service = {
  id: string;
  title: string;
  summary: string;
  /** Caminho em /public. Se o arquivo não existir, um placeholder elegante é exibido. */
  image: string;
  imageAlt: string;
  details: string[];
  note?: string;
};

export type FaqItem = { question: string; answer: string };

export type Testimonial = {
  id: string;
  text: string;
  couple: string;
  context: string;
  photo?: string;
  /** Enquanto true, o card é exibido com selo "Exemplo". Mude para false ao inserir um depoimento real. */
  isExample: boolean;
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  layout: "tall" | "wide" | "square" | "panorama";
  /** Opcional: caminho de um vídeo (mp4) em /public. */
  video?: string;
};
