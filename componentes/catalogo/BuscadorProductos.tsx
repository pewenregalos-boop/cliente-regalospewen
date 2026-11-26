import Link from "next/link";

export default function BuscadorProductos({ consulta, categoria }: { consulta: string; categoria?: string }) {
  const ruta = categoria && categoria !== "busqueda" ? `/catalogo/${encodeURIComponent(categoria)}` : "/catalogo/busqueda";
  return <form className="buscar-productos" action={ruta} method="get" role="search">
    {categoria === "busqueda" && <input type="hidden" name="categoria" value={categoria} />}
    <label htmlFor="consulta-productos">{categoria ? "Buscar en esta categoría" : "Buscar productos"}</label>
    <div>
      <input id="consulta-productos" name="q" type="search" defaultValue={consulta} maxLength={100} placeholder="Ej.: taza personalizada" />
      <button className="btn principal">Buscar</button>
      {consulta && <Link href={categoria === "busqueda" ? `${ruta}?categoria=busqueda` : ruta}>Limpiar búsqueda</Link>}
    </div>
  </form>;
}
