import { notFound } from "next/navigation";
import { consultaCatalogo, detalleCategoria } from "../../../modules/catalogo/service";
import VistaCategoria from "../../../componentes/catalogo/VistaCategoria";

export default async function Categoria({ params, searchParams }: PageProps<"/catalogo/[categoria]">) {
  const consulta = consultaCatalogo((await searchParams).q);
  const resultado = await detalleCategoria((await params).categoria, consulta);
  if (!resultado) notFound();
  return <VistaCategoria {...resultado} />;
}
