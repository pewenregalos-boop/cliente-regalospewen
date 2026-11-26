import { z } from "zod";
import { ErrorAplicacion } from "../../shared/errors";

export const MAX_BYTES = 3 * 1024 * 1024;
export const claveImagen = z.string().regex(/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\.(jpg|png|webp)$/);
const altImagen = z.string().trim().max(500);
export interface Imagen {
  id: number;
  clave: string;
  mime: string;
  alt: string;
}

export async function validarSubida(datos: FormData) {
  const archivo = datos.get("archivo");
  if (!archivo || typeof archivo === "string" || !archivo.size) throw new ErrorAplicacion(400, "Falta el archivo de imagen.");
  if (archivo.size > MAX_BYTES) throw new ErrorAplicacion(413, "La imagen supera el límite de 3 MiB.");
  const alt = altImagen.safeParse(datos.get("alt") ?? "");
  if (!alt.success) throw new ErrorAplicacion(400, "El texto alternativo no puede superar los 500 caracteres.");
  const bytes = new Uint8Array(await archivo.slice(0, 12).arrayBuffer());
  const coincide = (inicio: number, ...firma: number[]) => firma.every((byte, i) => bytes[inicio + i] === byte);
  const ext = archivo.name.toLowerCase().match(/\.([^.]+)$/)?.[1];
  const jpg = (ext === "jpg" || ext === "jpeg") && archivo.type === "image/jpeg" && coincide(0, 0xff, 0xd8, 0xff);
  const png = ext === "png" && archivo.type === "image/png" && coincide(0, 137, 80, 78, 71, 13, 10, 26, 10);
  const webp = ext === "webp" && archivo.type === "image/webp" && coincide(0, 82, 73, 70, 70) && coincide(8, 87, 69, 66, 80);
  if (!jpg && !png && !webp) throw new ErrorAplicacion(415, "La extensión, el tipo y el contenido deben coincidir: JPG, PNG o WebP.");
  return { archivo, alt: alt.data, extension: jpg ? "jpg" : png ? "png" : "webp" };
}
