import Link from "next/link";
import type { CategoriaCatalogo, ProductoCatalogo } from "../../modules/catalogo/schema";
import BuscadorProductos from "./BuscadorProductos";
import ResultadosProductos from "./ResultadosProductos";
import { enlace, texto, tituloPagina } from "../base/estilos";

export default function VistaCategoria({ categoria, productos, consulta }: {
  categoria: CategoriaCatalogo; productos: ProductoCatalogo[]; consulta: string;
}) {
  return <>
    <Link className={enlace} href="/catalogo">← Todas las categorías</Link>
    <h1 className={tituloPagina}>{categoria.titulo}</h1>
    {categoria.descripcion && <p className={texto}>{categoria.descripcion}</p>}
    <BuscadorProductos key={consulta} consulta={consulta} categoria={categoria.slug} />
    <ResultadosProductos productos={productos} consulta={consulta} />
  </>;
}
