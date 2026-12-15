import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Retorna o caminho público da imagem se o arquivo existir em /public;
 * caso contrário retorna null (o componente <Photo> mostra um placeholder).
 * Basta colocar o arquivo no caminho indicado em src/data/* para ele aparecer.
 */
export function resolveImage(publicPath: string | undefined): string | null {
  if (!publicPath) return null;
  const file = path.join(process.cwd(), "public", publicPath);
  return fs.existsSync(file) ? publicPath : null;
}
