import Link from "next/link";
import type { ProductoDetalle } from "../../modules/catalogo/schema";
import PrecioProducto from "./PrecioProducto";
import { rutaCategoria } from "./rutas";
import { clasesBoton } from "../base/Boton/estilos";
import { enlace, texto, tituloPagina } from "../base/estilos";

export default function FichaProducto({ producto: p }: { producto: ProductoDetalle }) {
  return <>
    <div className="flex flex-wrap items-center gap-3">
      <Link className={enlace} href="/catalogo/busqueda">← Buscar productos</Link>
      <Link className={enlace} href={rutaCategoria(p.categoria_slug)}>Ver categoría: {p.categoria}</Link>
    </div>
    <h1 className={tituloPagina}>{p.titulo}</h1>
    <PrecioProducto precio={p.precio} estado={p.estado} />
    {p.descripcion && <p className={`my-4 whitespace-pre-wrap ${texto}`}>{p.descripcion}</p>}
    <div className="catalogo-galeria my-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4" aria-label="Fotos del producto">
      {p.fotos.length ? p.fotos.map((foto, i) => <img key={foto.clave} src={`/api/imagenes/${foto.clave}`} alt={foto.alt} loading={i === 0 ? "eager" : "lazy"} className="h-auto w-full rounded-xl bg-marca-superficie" />)
        : <img src="/regalo.svg" alt="" width="480" height="200" className="h-auto w-full rounded-xl bg-marca-superficie" />}
    </div>
    <Link className={clasesBoton("secundario")} href="/#contacto">Consultar al taller</Link>
  </>;
}
