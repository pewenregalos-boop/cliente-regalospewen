import Link from "next/link";
import { Search, X } from "lucide-react";

export default function BuscadorProductos({ consulta, categoria }: { consulta: string; categoria?: string }) {
  const ruta = categoria && categoria !== "busqueda" ? `/catalogo/${encodeURIComponent(categoria)}` : "/catalogo/busqueda";
  return <form className="buscar-productos" action={ruta} method="get" role="search">
    {categoria === "busqueda" && <input type="hidden" name="categoria" value={categoria} />}
    <label htmlFor="consulta-productos">{categoria ? "Buscar en esta categoría" : "Buscar en el catálogo"}</label>
    <div className="buscar-productos-control">
      <Search className="buscar-productos-icono" size={20} aria-hidden="true" />
      <input id="consulta-productos" name="q" type="search" defaultValue={consulta} maxLength={100} placeholder="Ej.: taza personalizada" />
      <button className="btn principal" type="submit">Buscar</button>
    </div>
    {consulta && <Link className="buscar-productos-limpiar" href={categoria === "busqueda" ? `${ruta}?categoria=busqueda` : ruta}>
      <X size={16} aria-hidden="true" />Limpiar búsqueda
    </Link>}
  </form>;
}
