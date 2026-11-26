import Link from "next/link";
import { connection } from "next/server";
import { listarCategorias } from "../../modules/catalogo/service";
import ListaCategorias from "../../componentes/catalogo/ListaCategorias";

export const metadata = { title: "Catálogo · Regalos Pewen" };

export default async function Catalogo() {
  await connection();
  const categorias = await listarCategorias();
  return <>
    <Link href="/">← Volver a Inicio</Link>
    <h1>Catálogo</h1>
    <Link className="btn principal" href="/catalogo/busqueda">Buscar productos</Link>
    <ListaCategorias categorias={categorias} />
  </>;
}
