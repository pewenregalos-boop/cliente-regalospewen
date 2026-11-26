import { ErrorAplicacion } from "../../shared/errors";
import { claveImagen, validarSubida } from "./schema";
import { buscar, insertar, quitarSinUsos } from "./repository";
import { borrarObjeto, guardarObjeto, obtenerObjeto } from "./storage";
export { listar as listarImagenes } from "./repository";

function validarClave(clave: string) {
  if (!claveImagen.safeParse(clave).success) throw new ErrorAplicacion(404, "Imagen no encontrada.");
}

export async function subirImagen(datos: FormData) {
  const { archivo, extension, alt } = await validarSubida(datos);
  const clave = `${crypto.randomUUID()}.${extension}`;
  await guardarObjeto(clave, archivo);
  try {
    return await insertar(clave, archivo.type, alt);
  } catch (error) {
    await borrarObjeto(clave);
    throw error;
  }
}

export async function verImagen(clave: string) {
  validarClave(clave);
  const imagen = await buscar(clave);
  if (!imagen) throw new ErrorAplicacion(404, "Imagen no encontrada.");
  const objeto = await obtenerObjeto(clave);
  if (!objeto) throw new Error("Falta en R2 una imagen registrada");
  return { bytes: await objeto.arrayBuffer(), mime: imagen.mime };
}

export async function borrarImagen(clave: string) {
  validarClave(clave);
  const borrada = await quitarSinUsos(clave);
  if (!borrada && await buscar(clave)) throw new ErrorAplicacion(409, "La imagen sigue en uso.");
  // Idempotente: permite reintentar si R2 no respondió después del borrado en D1.
  await borrarObjeto(clave);
}

export async function limpiarDesvinculadas(claves: string[]) {
  for (const clave of new Set(claves)) {
    if (await quitarSinUsos(clave)) await borrarObjeto(clave);
  }
}
