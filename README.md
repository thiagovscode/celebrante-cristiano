# Celebrante Cristiano — Site institucional

Next.js (App Router) · React 19 · TypeScript strict · Tailwind CSS 4 · Radix UI (padrão shadcn/ui) · Motion · Lucide · React Hook Form + Zod.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

> No Windows PowerShell com scripts bloqueados, use `npm.cmd`.

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, **WhatsApp**, Instagram, e-mail, **cidade/região**, URL do site, trajetória/formação/experiência | `src/config/site.ts` |
| Serviços (textos e imagens) | `src/data/services.ts` |
| Perguntas frequentes | `src/data/faq.ts` |
| Depoimentos (troque `isExample` para `false` ao inserir reais) | `src/data/testimonials.ts` |
| Galeria (fotos e vídeos) | `src/data/gallery.ts` |
| Menu | `src/data/navigation.ts` |

Defina também `NEXT_PUBLIC_SITE_URL` (ex.: `https://www.seudominio.com.br`) no ambiente de publicação para canonical, Open Graph e sitemap.

## Imagens

Coloque os arquivos nos caminhos indicados em `src/data/*` (dentro de `public/images/`). Se um arquivo não existir, um placeholder elegante é exibido automaticamente; assim que o arquivo for adicionado, ele aparece. O `next/image` converte para AVIF/WebP.

Arquivos esperados: `hero/hero.jpg`, `about/about.jpg`, `services/{cristao,civil,diligencia,renovacao,personalizada}.jpg`, `gallery/{aliancas,buque,corredor}.jpg`.
Para vídeos na galeria, coloque o mp4 em `public/videos/` e use `video` em `gallery.ts`.

## Publicar na Vercel

Importe o repositório na Vercel (preset Next.js) ou rode `npx vercel`.

## Conteúdo jurídico

Textos sobre casamento civil são orientações gerais, sem garantia jurídica, e remetem ao cartório/comarca. Revise a Política de Privacidade com um profissional antes de publicar.
