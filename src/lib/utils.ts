import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Prefixa caminhos de /public com o basePath (necessário em GitHub Pages dentro de subpasta). */
export function withBase(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return path.startsWith("/") && !path.startsWith(base + "/") ? `${base}${path}` : path;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
