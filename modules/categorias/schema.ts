import { z } from "zod";

export const categoria = z.strictObject({
  titulo: z.string().trim().min(1),
  descripcion: z.string().default(""),
  imagen_id: z.number().int().positive().nullable().default(null),
});
export type DatosCategoria = z.output<typeof categoria>;
export type Categoria = DatosCategoria & { id: number; slug: string; fecha: string };
