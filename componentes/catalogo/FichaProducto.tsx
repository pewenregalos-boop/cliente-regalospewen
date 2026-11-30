import Link from "next/link";
import type { ProductoDetalle } from "../../modules/catalogo/schema";
import { consultarProducto } from "../../data/tienda";
import EtiquetaAgotado from "./EtiquetaAgotado";
import PrecioProducto, { formatearPrecio } from "./PrecioProducto";
import { rutaCategoria } from "./rutas";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import { clasesBoton } from "../base/Boton/estilos";
import { enlace, texto, titulo } from "../base/estilos";

const imagen = "w-full rounded-xl border border-marca-borde bg-brillo";

export default function FichaProducto({ producto: p }: { producto: ProductoDetalle }) {
  const agotado = p.estado === "agotado";
  const consulta = consultarProducto({ titulo: p.titulo, precio: formatearPrecio(p.precio), agotado });
  const tono = agotado ? "opacity-60 grayscale" : "saturate-foto";
  return <>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[.95rem]">
      <Link className={enlace} href="/catalogo/busqueda">← Buscar productos</Link>
      <Link className={enlace} href={rutaCategoria(p.categoria_slug)}>Ver categoría: {p.categoria}</Link>
    </div>
    <div className="mt-6 grid max-w-5xl grid-cols-1 items-start gap-6 tablet:grid-cols-[1.05fr_.95fr] tablet:gap-8">
      <div className="relative">
        <div className="catalogo-galeria grid grid-cols-3 gap-3" aria-label="Fotos del producto">
          {p.fotos.length ? p.fotos.map((foto, i) => <img key={foto.clave} src={`/api/imagenes/${foto.clave}`} alt={foto.alt} loading={i === 0 ? "eager" : "lazy"} className={`${imagen} aspect-square ${i === 0 ? "col-span-3 object-contain shadow-lamina" : "object-cover"} ${tono}`} />)
            : <img src="/regalo.svg" alt="" width="480" height="480" className={`${imagen} col-span-3 aspect-square object-contain p-10`} />}
        </div>
        {agotado && <EtiquetaAgotado />}
      </div>
      <div className={`rounded-tarjeta border p-6 ${agotado ? "border-marca-borde bg-marca-apagado" : "border-marca-fuerte bg-brillo shadow-lamina"}`}>
        <p className="inline-block rounded-full bg-intenso px-3 py-1 text-[.82rem] font-semibold text-marca-fondo">{p.categoria}</p>
        <h1 className={`${titulo} my-4 text-[clamp(2rem,4vw,3.2rem)] tracking-[-.04em]`}>{p.titulo}</h1>
        <PrecioProducto precio={p.precio} className={`text-[1.9rem] font-bold leading-tight ${agotado ? "text-marca-suave" : "text-marca-fucsia"}`} />
        <p className={`mt-2 text-[.92rem] font-semibold ${texto}`}>{agotado ? "Sin stock por ahora" : "● Disponible"}</p>
        {p.descripcion && <p className={`mt-4 whitespace-pre-wrap border-t border-marca-borde pt-4 ${texto}`}>{p.descripcion}</p>}
        <EnlaceExterno className={clasesBoton("principal", "mt-6 w-full !py-4 !text-base")} href={consulta}>
          <Icono nombre="chat" />{agotado ? "Preguntar cuándo vuelve" : "Consultar por WhatsApp"}
        </EnlaceExterno>
        <p className={`mt-2 text-center text-[.82rem] ${texto}`}>El mensaje sobre este producto ya va escrito; solo falta enviarlo.</p>
        <p className="mt-3 text-center text-[.92rem]"><Link className={enlace} href="/#contacto">Consultar al taller por otro medio</Link></p>
      </div>
    </div>
  </>;
}
