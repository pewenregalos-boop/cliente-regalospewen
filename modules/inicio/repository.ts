import { bindings } from "../../shared/cloudflare";

interface ConPortada { id: number; titulo: string; descripcion: string; clave: string | null; alt: string | null }
export type NoticiaInicio = ConPortada & { fecha: string };
export type ProductoInicio = ConPortada & { categoria_id: number; estado: "publicado" | "agotado"; precio: number | null };
export type CategoriaInicio = ConPortada & { slug: string; productos: ProductoInicio[] };

export async function leerInicio() {
  const { DB } = await bindings();
  const [noticias, categorias, productos] = await Promise.all([
    DB.prepare(`SELECT n.id,n.titulo,n.descripcion,n.fecha,i.clave,i.alt FROM noticia n
      LEFT JOIN imagen i ON i.id=(SELECT imagen_id FROM imagen_noticia WHERE noticia_id=n.id ORDER BY orden,imagen_id LIMIT 1)
      WHERE n.estado=? ORDER BY n.fecha DESC,n.id DESC`).bind("publicado").all<NoticiaInicio>(),
    DB.prepare(`SELECT c.id,c.slug,c.titulo,c.descripcion,i.clave,i.alt FROM categoria c
      LEFT JOIN imagen i ON c.imagen_id=i.id ORDER BY c.id`).all<Omit<CategoriaInicio, "productos">>(),
    DB.prepare(`SELECT p.id,p.titulo,p.descripcion,p.categoria_id,p.precio,p.estado,i.clave,i.alt FROM producto p
      LEFT JOIN imagen i ON i.id=(SELECT imagen_id FROM imagen_producto WHERE producto_id=p.id ORDER BY orden,imagen_id LIMIT 1)
      WHERE p.estado IN (?,?) ORDER BY p.fecha DESC,p.id DESC`).bind("publicado","agotado").all<ProductoInicio>(),
  ]);
  return { noticias: noticias.results, categorias: categorias.results, productos: productos.results };
}
