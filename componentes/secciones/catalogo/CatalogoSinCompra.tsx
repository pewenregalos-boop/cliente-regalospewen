import { Gift } from "lucide-react";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaCategoria from "./TarjetaCategoria";
import Link from "next/link";
import { enlace, rejillaTres, texto } from "../../base/estilos";

import type { CategoriaInicio } from "../../../modules/inicio/repository";

export default function CatalogoSinCompra({ categorias }: { categorias: CategoriaInicio[] }) {
  return (
    <MarcoSeccion id="catalogo">
      <TituloSeccion icono={Gift} rotulo="Hecho a pedido">Catálogo</TituloSeccion>
      <p className={`mb-[1.6rem] ${texto}`}>{categorias.length ? "Elige una categoría para ver sus productos." : "Pronto compartiremos los productos del taller."}</p>
      <p className="mb-[1.6rem]"><Link className={enlace} href="/catalogo/busqueda">Buscar productos en el catálogo</Link></p>
      <div className={rejillaTres}>
        {categorias.map(categoria => <TarjetaCategoria key={categoria.id} categoria={categoria} />)}
      </div>
    </MarcoSeccion>
  );
}
