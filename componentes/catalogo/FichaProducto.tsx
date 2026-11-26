import Link from "next/link";
import type { ProductoDetalle } from "../../modules/catalogo/schema";
import PrecioProducto from "./PrecioProducto";
import { rutaCategoria } from "./rutas";

export default function FichaProducto({ producto: p }: { producto: ProductoDetalle }) {
  return <>
    <div className="acciones catalogo-enlaces">
      <Link href="/catalogo/busqueda">← Buscar productos</Link>
      <Link href={rutaCategoria(p.categoria_slug)}>Ver categoría: {p.categoria}</Link>
    </div>
    <h1>{p.titulo}</h1>
    <PrecioProducto precio={p.precio} estado={p.estado} />
    {p.descripcion && <p className="catalogo-descripcion">{p.descripcion}</p>}
    <div className="catalogo-galeria" aria-label="Fotos del producto">
      {p.fotos.length ? p.fotos.map((foto, i) => <img key={foto.clave} src={`/api/imagenes/${foto.clave}`} alt={foto.alt} loading={i === 0 ? "eager" : "lazy"} />)
        : <img src="/regalo.svg" alt="" width="480" height="200" />}
    </div>
    <Link className="btn secundario" href="/#contacto">Consultar al taller</Link>
  </>;
}
