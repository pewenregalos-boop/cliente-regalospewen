import { bindings } from "../../shared/cloudflare";

interface ConPortada { id: number; titulo: string; descripcion: string; clave: string | null; alt: string | null }
export type NoticiaInicio = ConPortada & { fecha: string };
export type CategoriaInicio = Pick<ConPortada, "id" | "titulo" | "clave" | "alt"> & { slug: string };

export async function leerInicio() {
  const { DB } = await bindings();
  const [noticias, categorias, destacado] = await Promise.all([
    DB.prepare(`SELECT n.id,n.titulo,n.descripcion,n.fecha,i.clave,i.alt FROM noticia n
      LEFT JOIN imagen i ON i.id=(SELECT imagen_id FROM imagen_noticia WHERE noticia_id=n.id ORDER BY orden,imagen_id LIMIT 1)
      WHERE n.estado=? ORDER BY n.fecha DESC,n.id DESC`).bind("publicado").all<NoticiaInicio>(),
    DB.prepare(`SELECT c.id,c.slug,c.titulo,i.clave,i.alt FROM categoria c
      LEFT JOIN imagen i ON c.imagen_id=i.id ORDER BY c.id`).all<CategoriaInicio>(),
    DB.prepare(`SELECT titulo FROM producto WHERE estado IN (?,?)
      ORDER BY fecha DESC,id DESC LIMIT 1`).bind("publicado","agotado").first<{ titulo: string }>(),
  ]);
  return { noticias: noticias.results, categorias: categorias.results, destacado };
}
