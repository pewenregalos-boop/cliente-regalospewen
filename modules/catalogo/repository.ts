import { bindings } from "../../shared/cloudflare";
import type { CategoriaCatalogo, FotoCatalogo, ProductoCatalogo } from "./schema";

const categorias = `SELECT c.id,c.slug,c.titulo,c.descripcion,i.clave,i.alt FROM categoria c
  LEFT JOIN imagen i ON i.id=c.imagen_id`;
const productos = `SELECT p.id,p.titulo,p.descripcion,p.precio,p.estado,c.titulo AS categoria,c.slug AS categoria_slug,i.clave,i.alt
  FROM producto p JOIN categoria c ON c.id=p.categoria_id
  LEFT JOIN imagen i ON i.id=(SELECT imagen_id FROM imagen_producto WHERE producto_id=p.id ORDER BY orden,imagen_id LIMIT 1)
  WHERE p.estado IN ('publicado','agotado')`;

export async function listarCategorias() {
  const { DB } = await bindings();
  return (await DB.prepare(`${categorias} ORDER BY c.id`).all<CategoriaCatalogo>()).results;
}

export async function buscarCategoria(slug: string) {
  const { DB } = await bindings();
  return DB.prepare(`${categorias} WHERE c.slug=?`).bind(slug).first<CategoriaCatalogo>();
}

export async function listarProductos(categoriaId?: number) {
  const { DB } = await bindings();
  const orden = " ORDER BY p.fecha DESC,p.id DESC";
  const consulta = categoriaId === undefined
    ? DB.prepare(productos + orden)
    : DB.prepare(`${productos} AND p.categoria_id=?${orden}`).bind(categoriaId);
  return (await consulta.all<ProductoCatalogo>()).results;
}

export async function buscarProducto(id: number) {
  const { DB } = await bindings();
  const [detalle, galeria] = await DB.batch([
    DB.prepare(`${productos} AND p.id=?`).bind(id),
    DB.prepare(`SELECT i.clave,i.alt FROM imagen_producto ip JOIN imagen i ON i.id=ip.imagen_id
      JOIN producto p ON p.id=ip.producto_id WHERE p.id=? AND p.estado IN ('publicado','agotado')
      ORDER BY ip.orden,ip.imagen_id`).bind(id),
  ]);
  const producto = detalle.results[0] as ProductoCatalogo | undefined;
  return producto ? { ...producto, fotos: galeria.results as FotoCatalogo[] } : null;
}
