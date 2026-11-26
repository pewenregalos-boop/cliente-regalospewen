import Link from "next/link";
import type { CategoriaCatalogo } from "../../modules/catalogo/schema";
import { rutaCategoria } from "./rutas";

export default function ListaCategorias({ categorias }: { categorias: CategoriaCatalogo[] }) {
  if (!categorias.length) return <p>Aún no hay categorías en el catálogo.</p>;
  return <ul className="catalogo-lista categorias">{categorias.map(c => <li className="tarjeta" key={c.id}>
    <img src={c.clave ? `/api/imagenes/${c.clave}` : "/regalo.svg"} alt={c.alt ?? ""} width="480" height="200" loading="lazy" />
    <div><h2>{c.titulo}</h2><p>{c.descripcion}</p><Link href={rutaCategoria(c.slug)} aria-label={`Ver categoría ${c.titulo}`}>Ver categoría</Link></div>
  </li>)}</ul>;
}
