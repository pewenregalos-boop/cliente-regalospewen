import Link from "next/link";
import { Search, X } from "lucide-react";
import { clasesBoton } from "../base/Boton/estilos";
import { enlace } from "../base/estilos";

export default function BuscadorProductos({ consulta, categoria }: { consulta: string; categoria?: string }) {
  const ruta = categoria && categoria !== "busqueda" ? `/catalogo/${encodeURIComponent(categoria)}` : "/catalogo/busqueda";
  return <form className="my-6 max-w-[40rem]" action={ruta} method="get" role="search">
    {categoria === "busqueda" && <input type="hidden" name="categoria" value={categoria} />}
    <label className="mb-[.45rem] block text-[.9rem] font-semibold text-marca-suave" htmlFor="consulta-productos">{categoria ? "Buscar en esta categoría" : "Buscar en el catálogo"}</label>
    <div className="flex items-center gap-[.35rem] rounded-[14px] border border-marca-control bg-marca-superficie p-[.3rem] focus-within:border-marca-acento focus-within:shadow-foco">
      <Search className="ml-2 flex-none text-marca-acento" size={20} aria-hidden="true" />
      <input className="min-w-0 flex-1 border-0 bg-transparent px-1 py-[.55rem] placeholder:text-marca-suave focus:outline-none" id="consulta-productos" name="q" type="search" defaultValue={consulta} maxLength={100} placeholder="Ej.: taza personalizada" />
      <button className={clasesBoton("principal", "min-h-11 flex-none !px-[.85rem] !py-[.55rem]")} type="submit">Buscar</button>
    </div>
    {consulta && <Link className={`inline-flex min-h-11 items-center gap-[.3rem] text-[.9rem] text-marca-acento ${enlace}`} href={categoria === "busqueda" ? `${ruta}?categoria=busqueda` : ruta}>
      <X size={16} aria-hidden="true" />Limpiar búsqueda
    </Link>}
  </form>;
}
