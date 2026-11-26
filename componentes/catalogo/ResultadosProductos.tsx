import Link from "next/link";
import type { ProductoCatalogo } from "../../modules/catalogo/schema";
import PrecioProducto from "./PrecioProducto";
import { rutaProducto } from "./rutas";

export default function ResultadosProductos({ productos, consulta }: { productos: ProductoCatalogo[]; consulta: string }) {
  if (!productos.length) return <p>{consulta ? `No encontramos productos para «${consulta}». Prueba con otra búsqueda.` : "Todavía no hay productos para mostrar."}</p>;
  return <ul className="catalogo-lista categorias">{productos.map(p => <li key={p.id} className="tarjeta">
    <img src={p.clave ? `/api/imagenes/${p.clave}` : "/regalo.svg"} alt={p.alt ?? ""} width="480" height="200" loading="lazy" />
    <div>
      <p>{p.categoria}</p>
      <h2>{p.titulo}</h2>
      <PrecioProducto precio={p.precio} estado={p.estado} />
      <Link href={rutaProducto(p.id)} aria-label={`Ver detalle de ${p.titulo}`}>Ver detalle</Link>
    </div>
  </li>)}</ul>;
}
