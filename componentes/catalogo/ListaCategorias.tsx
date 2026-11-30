import type { CategoriaCatalogo } from "../../modules/catalogo/schema";
import TarjetaCategoria from "../secciones/catalogo/TarjetaCategoria";
import { rejillaTres, texto } from "../base/estilos";

export default function ListaCategorias({ categorias }: { categorias: CategoriaCatalogo[] }) {
  if (!categorias.length) return <p className={texto}>Aún no hay categorías en el catálogo.</p>;
  return <ul className={`catalogo-lista my-8 max-w-5xl list-none p-0 ${rejillaTres}`}>{categorias.map(c => <li className="min-w-0" key={c.id}>
    <TarjetaCategoria categoria={c} nivel="h2" />
  </li>)}</ul>;
}
