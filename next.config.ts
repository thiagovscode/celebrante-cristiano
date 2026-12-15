import type { NextConfig } from "next";

// Publicação estática (GitHub Pages). Em subpasta, defina NEXT_PUBLIC_BASE_PATH=/nome-do-repo
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath,
  // Exportação estática não tem otimizador de imagens em tempo real.
  // Para AVIF/WebP automáticos, publique na Vercel e remova `output` e `unoptimized`.
  images: { unoptimized: true },
};

export default nextConfig;
