import Link from "next/link";
import type { ProductoCatalogo } from "../../modules/catalogo/schema";
import EtiquetaAgotado from "./EtiquetaAgotado";
import PrecioProducto from "./PrecioProducto";
import { rutaProducto } from "./rutas";
import { clasesBoton } from "../base/Boton/estilos";
import { rejillaTres, tarjetaCuerpo, texto, titulo3 } from "../base/estilos";

const marco = "flex flex-col overflow-hidden rounded-xl border";
const viva = `${marco} border-marca-fuerte bg-brillo shadow-lamina motion-safe:transition-transform motion-safe:duration-200 motion-safe:fine-pointer:hover:-translate-y-1`;
const apagada = `${marco} border-marca-borde bg-marca-apagado`;

export default function ResultadosProductos({ productos, consulta }: { productos: ProductoCatalogo[]; consulta: string }) {
  if (!productos.length) return <p className={texto}>{consulta ? `No encontramos productos para «${consulta}». Prueba con otra búsqueda.` : "Todavía no hay productos para mostrar."}</p>;
  return <ul className={`catalogo-lista my-6 list-none p-0 ${rejillaTres}`}>{productos.map(p => {
    const agotado = p.estado === "agotado";
    return <li key={p.id} className={agotado ? apagada : viva}>
      <div className="relative">
        <img src={p.clave ? `/api/imagenes/${p.clave}` : "/regalo.svg"} alt={p.alt ?? ""} width="480" height="360" loading="lazy" className={`aspect-[4/3] h-auto w-full object-cover ${agotado ? "opacity-60 grayscale" : "saturate-foto"}`} />
        {agotado && <EtiquetaAgotado />}
      </div>
      <div className={tarjetaCuerpo}>
        <p className={`text-[.95rem] ${texto}`}>{p.categoria}</p>
        <h2 className={`my-2 ${titulo3}`}>{p.titulo}</h2>
        <PrecioProducto precio={p.precio} className={`mb-4 text-[1.25rem] font-bold ${agotado ? "text-marca-suave" : "text-marca-fucsia"}`} />
        <Link className={clasesBoton(agotado ? "secundario" : "principal", "mt-auto w-full")} href={rutaProducto(p.id)} aria-label={`Ver detalle de ${p.titulo}`}>Ver detalle</Link>
      </div>
    </li>;
  })}</ul>;
}
