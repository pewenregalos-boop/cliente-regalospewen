import Link from "next/link";
import { connection } from "next/server";
import { listarCategorias } from "../../modules/catalogo/service";
import { clasesBoton } from "../../componentes/base/Boton/estilos";
import { enlace, tituloPagina } from "../../componentes/base/estilos";
import ListaCategorias from "../../componentes/catalogo/ListaCategorias";

export const metadata = { title: "Catálogo · Regalos Pewen" };

export default async function Catalogo() {
  await connection();
  const categorias = await listarCategorias();
  return <>
    <Link className={enlace} href="/">← Volver a Inicio</Link>
    <h1 className={tituloPagina}>Catálogo</h1>
    <Link className={clasesBoton("principal")} href="/catalogo/busqueda">Buscar productos</Link>
    <ListaCategorias categorias={categorias} />
  </>;
}
