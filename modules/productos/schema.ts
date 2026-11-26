import { z } from "zod";
import { galeria } from "../imagenes/galeria/schema";
export const producto = z.strictObject({
  categoria_id: z.number().int().positive(),
  titulo: z.string().trim().min(1),
  descripcion: z.string().default(""),
  precio: z.number().int().nonnegative().nullable().default(null),
  estado: z.enum(["borrador", "publicado", "agotado"]).default("borrador"),
  imagenes: galeria,
});
export type DatosProducto = z.output<typeof producto>;
