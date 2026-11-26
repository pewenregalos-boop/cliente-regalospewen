import { z } from "zod";
import { ErrorAplicacion } from "../../shared/errors";
import { limpiarDesvinculadas, subirImagen, verImagen } from "./service";
import { buscar } from "./repository";
import { claveImagen } from "./schema";

const esquema = z.object({
  datos: z.record(z.string(), z.unknown()),
  fotos: z.array(z.object({ clave: claveImagen.optional(), alt: z.string().max(500) })),
});

export async function guardarFormulario(
  form: FormData, portadaUnica: boolean, guardar: (datos: unknown) => Promise<unknown>,
) {
  let crudo: unknown;
  try { crudo = JSON.parse(String(form.get("formulario"))); }
  catch { throw new ErrorAplicacion(400, "No se pudo leer el formulario."); }
  const r = esquema.safeParse(crudo);
  if (!r.success || (portadaUnica && r.data.fotos.length > 1)) throw new ErrorAplicacion(400, "Revisa la selección de imágenes y sus descripciones.");
  const nuevas: string[] = [];
  const ids: number[] = [];
  try {
    for (const [i, foto] of r.data.fotos.entries()) {
      const subida = new FormData();
      if (foto.clave) {
        const original = await buscar(foto.clave);
        if (!original) throw new ErrorAplicacion(409, "Una imagen ya no está disponible. Quítala o reemplázala.");
        if (original.alt === foto.alt) { ids.push(original.id); continue; }
        // Otra publicación puede compartir la original: conserva su descripción.
        const { bytes, mime } = await verImagen(foto.clave);
        subida.set("archivo", new Blob([bytes], { type: mime }), foto.clave);
      } else {
        const archivo = form.get(`foto-${i}`);
        if (!archivo || typeof archivo === "string") throw new ErrorAplicacion(400, "Falta una de las fotos seleccionadas.");
        subida.set("archivo", archivo);
      }
      subida.set("alt", foto.alt);
      const imagen = await subirImagen(subida);
      nuevas.push(imagen.clave);
      ids.push(imagen.id);
    }
    return await guardar({ ...r.data.datos, ...(portadaUnica ? { imagen_id: ids[0] ?? null } : { imagenes: ids }) });
  } catch (error) {
    await limpiarDesvinculadas(nuevas);
    throw error;
  }
}
