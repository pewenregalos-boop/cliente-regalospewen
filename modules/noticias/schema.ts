import { z } from "zod";
import { galeria } from "../imagenes/galeria/schema";
export const noticia = z.strictObject({
  titulo: z.string().trim().min(1),
  descripcion: z.string().default(""),
  contenido: z.string().default(""),
  estado: z.enum(["borrador", "publicado"]).default("borrador"),
  imagenes: galeria,
});
export type DatosNoticia = z.output<typeof noticia>;
