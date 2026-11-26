import { z } from "zod";
export const galeria = z.array(z.number().int().positive())
  .refine(ids => new Set(ids).size === ids.length, "La galería contiene imágenes repetidas.").default([]);
