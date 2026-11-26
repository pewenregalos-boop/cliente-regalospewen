import { bindings } from "../../shared/cloudflare";

export async function guardarObjeto(clave: string, archivo: File) {
  const { IMAGENES } = await bindings();
  await IMAGENES.put(clave, await archivo.arrayBuffer(), { httpMetadata: { contentType: archivo.type } });
}

export async function obtenerObjeto(clave: string) {
  const { IMAGENES } = await bindings();
  return IMAGENES.get(clave);
}

export async function borrarObjeto(clave: string) {
  const { IMAGENES } = await bindings();
  await IMAGENES.delete(clave);
}
