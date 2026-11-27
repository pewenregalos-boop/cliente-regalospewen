import Link from "next/link";
import type { CategoriaCatalogo } from "../../modules/catalogo/schema";
import { rutaCategoria } from "./rutas";
import { enlaceIcono, rejillaTres, tarjeta, tarjetaCuerpo, texto, titulo3 } from "../base/estilos";

export default function ListaCategorias({ categorias }: { categorias: CategoriaCatalogo[] }) {
  if (!categorias.length) return <p className={texto}>Aún no hay categorías en el catálogo.</p>;
  return <ul className={`catalogo-lista my-6 list-none p-0 ${rejillaTres}`}>{categorias.map(c => <li className={tarjeta} key={c.id}>
    <img src={c.clave ? `/api/imagenes/${c.clave}` : "/regalo.svg"} alt={c.alt ?? ""} width="480" height="200" loading="lazy" className="aspect-[12/5] h-auto w-full object-cover" />
    <div className={tarjetaCuerpo}><h2 className={`my-2 ${titulo3}`}>{c.titulo}</h2><p className={`text-[.95rem] ${texto}`}>{c.descripcion}</p><Link className={`mt-auto pt-[1.2rem] font-semibold ${enlaceIcono}`} href={rutaCategoria(c.slug)} aria-label={`Ver categoría ${c.titulo}`}>Ver categoría</Link></div>
  </li>)}</ul>;
}
