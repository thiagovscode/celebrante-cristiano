import type { GalleryItem } from "@/types";

/**
 * Imagens ilustrativas. Substitua os arquivos em /public/images/gallery
 * (mantendo os nomes) ou edite esta lista. Para vídeo, adicione `video: "/videos/x.mp4"`
 * e use uma imagem de capa em `src`.
 */
export const galleryItems: GalleryItem[] = [
  { id: "g1", src: "/images/about/about.jpg", alt: "Celebrante em jardim de oliveiras segurando um livro", layout: "tall" },
  { id: "g2", src: "/images/hero/hero.jpg", alt: "Cerimônia ao ar livre ao entardecer com arco floral", layout: "wide" },
  { id: "g3", src: "/images/gallery/aliancas.jpg", alt: "Alianças sobre tecido de linho com folhas de oliveira", layout: "square" },
  { id: "g4", src: "/images/gallery/buque.jpg", alt: "Buquê de noiva com fundo suave", layout: "square" },
  { id: "g5", src: "/images/gallery/corredor.jpg", alt: "Corredor da cerimônia com pétalas e cadeiras", layout: "panorama" },
];
