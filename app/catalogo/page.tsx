import Link from "next/link";
import { Gift, Search } from "lucide-react";
import { connection } from "next/server";
import { listarCategorias } from "../../modules/catalogo/service";
import { clasesBoton } from "../../componentes/base/Boton/estilos";
import { enlace, texto, tituloPagina } from "../../componentes/base/estilos";
import Divisor from "../../componentes/base/Divisor";
import ListaCategorias from "../../componentes/catalogo/ListaCategorias";

export const metadata = { title: "Catálogo · Regalos Pewen" };

export default async function Catalogo() {
  await connection();
  const categorias = await listarCategorias();
  return <>
    <Link className={enlace} href="/">← Volver a Inicio</Link>
    <h1 className={tituloPagina}>Catálogo</h1>
    <div className="flex max-w-5xl flex-wrap items-center justify-between gap-4">
      <p className={texto}>Elige una categoría para ver sus productos.</p>
      <Link className={clasesBoton("principal")} href="/catalogo/busqueda"><Search size={18} aria-hidden="true" />Buscar productos</Link>
    </div>
    <Divisor icono={Gift} className="mt-4 max-w-5xl" />
    <ListaCategorias categorias={categorias} />
    <Divisor className="max-w-5xl" />
  </>;
}
