import { bindings } from "../../shared/cloudflare";
import type { Categoria, DatosCategoria } from "./schema";

export async function listar() {
  const { DB } = await bindings();
  return (await DB.prepare("SELECT * FROM categoria ORDER BY id").all<Categoria>()).results;
}
export async function buscar(id: number) {
  const { DB } = await bindings();
  return DB.prepare("SELECT * FROM categoria WHERE id=?").bind(id).first<Categoria>();
}
export async function crear(d: DatosCategoria, slug: string) {
  const { DB } = await bindings();
  return DB.prepare("INSERT INTO categoria(titulo, slug, descripcion, imagen_id) VALUES(?,?,?,?) RETURNING *")
    .bind(d.titulo, slug, d.descripcion, d.imagen_id).first<Categoria>();
}
export async function cambiar(id: number, cambio?: { datos: DatosCategoria; slug: string }) {
  const { DB } = await bindings();
  const anterior = DB.prepare("SELECT clave FROM imagen JOIN categoria ON categoria.imagen_id=imagen.id WHERE categoria.id=?").bind(id);
  const mutacion = cambio
    ? DB.prepare("UPDATE categoria SET titulo=?,slug=?,descripcion=?,imagen_id=? WHERE id=? RETURNING *")
        .bind(cambio.datos.titulo, cambio.slug, cambio.datos.descripcion, cambio.datos.imagen_id, id)
    : DB.prepare("DELETE FROM categoria WHERE id=? RETURNING *").bind(id);
  const [prev, fila] = await DB.batch<Categoria & { clave: string }>([anterior, mutacion]);
  return { anterior: prev.results.map(r => r.clave), fila: fila.results[0] };
}
