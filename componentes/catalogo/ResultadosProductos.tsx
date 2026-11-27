import Link from "next/link";
import type { ProductoCatalogo } from "../../modules/catalogo/schema";
import PrecioProducto from "./PrecioProducto";
import { rutaProducto } from "./rutas";
import { enlaceIcono, rejillaTres, tarjeta, tarjetaCuerpo, texto, titulo3 } from "../base/estilos";

export default function ResultadosProductos({ productos, consulta }: { productos: ProductoCatalogo[]; consulta: string }) {
  if (!productos.length) return <p className={texto}>{consulta ? `No encontramos productos para «${consulta}». Prueba con otra búsqueda.` : "Todavía no hay productos para mostrar."}</p>;
  return <ul className={`catalogo-lista my-6 list-none p-0 ${rejillaTres}`}>{productos.map(p => <li key={p.id} className={tarjeta}>
    <img src={p.clave ? `/api/imagenes/${p.clave}` : "/regalo.svg"} alt={p.alt ?? ""} width="480" height="200" loading="lazy" className="aspect-[12/5] h-auto w-full object-cover" />
    <div className={tarjetaCuerpo}>
      <p className={`text-[.95rem] ${texto}`}>{p.categoria}</p>
      <h2 className={`my-2 ${titulo3}`}>{p.titulo}</h2>
      <PrecioProducto precio={p.precio} estado={p.estado} />
      <Link className={`mt-auto pt-[1.2rem] font-semibold ${enlaceIcono}`} href={rutaProducto(p.id)} aria-label={`Ver detalle de ${p.titulo}`}>Ver detalle</Link>
    </div>
  </li>)}</ul>;
}
