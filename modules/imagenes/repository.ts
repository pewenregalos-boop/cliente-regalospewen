import { bindings } from "../../shared/cloudflare";
import type { Imagen } from "./schema";

export async function listar() {
  const { DB } = await bindings();
  return (await DB.prepare("SELECT id, clave, mime, alt FROM imagen ORDER BY id").all<Imagen>()).results;
}

export async function insertar(clave: string, mime: string, alt: string) {
  const { DB } = await bindings();
  const imagen = await DB.prepare("INSERT INTO imagen (clave, mime, alt) VALUES (?, ?, ?) RETURNING id, clave, mime, alt")
    .bind(clave, mime, alt).first<Imagen>();
  if (!imagen) throw new Error("D1 no confirmó la inserción de la imagen");
  return imagen;
}

export async function buscar(clave: string) {
  const { DB } = await bindings();
  return DB.prepare("SELECT id, clave, mime, alt FROM imagen WHERE clave = ?").bind(clave).first<Imagen>();
}

export async function quitarSinUsos(clave: string) {
  const { DB } = await bindings();
  return DB.prepare(`DELETE FROM imagen WHERE clave = ?
    AND NOT EXISTS (SELECT 1 FROM categoria WHERE imagen_id = imagen.id)
    AND NOT EXISTS (SELECT 1 FROM imagen_producto WHERE imagen_id = imagen.id)
    AND NOT EXISTS (SELECT 1 FROM imagen_noticia WHERE imagen_id = imagen.id)
    RETURNING id`).bind(clave).first<{ id: number }>();
}
