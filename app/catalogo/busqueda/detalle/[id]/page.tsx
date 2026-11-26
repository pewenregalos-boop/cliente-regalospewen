import { notFound } from "next/navigation";
import { connection } from "next/server";
import FichaProducto from "../../../../../componentes/catalogo/FichaProducto";
import { detalleProducto } from "../../../../../modules/catalogo/service";

export default async function Detalle({ params }: PageProps<"/catalogo/busqueda/detalle/[id]">) {
  await connection();
  const producto = await detalleProducto((await params).id);
  if (!producto) notFound();
  return <FichaProducto producto={producto} />;
}
