import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarEnCatalogo, consultaCatalogo, detalleCategoria } from "../../../modules/catalogo/service";
import { enlace, tituloPagina } from "../../../componentes/base/estilos";
import BuscadorProductos from "../../../componentes/catalogo/BuscadorProductos";
import ResultadosProductos from "../../../componentes/catalogo/ResultadosProductos";
import VistaCategoria from "../../../componentes/catalogo/VistaCategoria";

export const metadata = { title: "Buscar productos · Regalos Pewen" };

export default async function Busqueda({ searchParams }: PageProps<"/catalogo/busqueda">) {
  const { q, categoria } = await searchParams;
  const consulta = consultaCatalogo(q);
  if (categoria === "busqueda") {
    const resultado = await detalleCategoria(categoria, consulta);
    if (!resultado) notFound();
    return <VistaCategoria {...resultado} />;
  }
  const productos = await buscarEnCatalogo(consulta);
  return <>
    <Link className={enlace} href="/catalogo">← Volver al catálogo</Link>
    <h1 className={tituloPagina}>Buscar productos</h1>
    <BuscadorProductos key={consulta} consulta={consulta} />
    <ResultadosProductos productos={productos} consulta={consulta} />
  </>;
}
