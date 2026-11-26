import { ErrorAplicacion } from "./errors";

export async function conSlug<T>(titulo: string, guardar: (slug: string) => Promise<T>) {
  const base = titulo.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "entrada";
  for (let n = 1; ; n++) {
    try {
      return await guardar(n === 1 ? base : `${base}-${n}`);
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      if (/UNIQUE constraint failed: (categoria|producto|noticia)\.slug\b/.test(error.message)) continue;
      if (/FOREIGN KEY constraint failed/.test(error.message)) throw new ErrorAplicacion(409, "La referencia a una categoría o imagen no es válida.");
      throw error;
    }
  }
}
