import Link from "next/link";
import type { CategoriaCatalogo, ProductoCatalogo } from "../../modules/catalogo/schema";
import BuscadorProductos from "./BuscadorProductos";
import ResultadosProductos from "./ResultadosProductos";

export default function VistaCategoria({ categoria, productos, consulta }: {
  categoria: CategoriaCatalogo; productos: ProductoCatalogo[]; consulta: string;
}) {
  return <>
    <Link href="/catalogo">← Todas las categorías</Link>
    <h1>{categoria.titulo}</h1>
    {categoria.descripcion && <p>{categoria.descripcion}</p>}
    <BuscadorProductos key={consulta} consulta={consulta} categoria={categoria.slug} />
    <ResultadosProductos productos={productos} consulta={consulta} />
  </>;
}
