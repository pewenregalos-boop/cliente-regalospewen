import { Gift, Search } from "lucide-react";
import Divisor from "../../base/Divisor";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaCategoria from "./TarjetaCategoria";
import Link from "next/link";
import { clasesBoton } from "../../base/Boton/estilos";
import { rejillaTres, texto } from "../../base/estilos";

import type { CategoriaInicio } from "../../../modules/inicio/repository";

export default function CatalogoSinCompra({ categorias }: { categorias: CategoriaInicio[] }) {
  return (
    <MarcoSeccion id="catalogo">
      <TituloSeccion icono={Gift} rotulo="Hecho a pedido">Catálogo</TituloSeccion>
      <div className="mb-4 flex max-w-5xl flex-wrap items-center justify-between gap-4">
        <p className={texto}>{categorias.length ? "Elige una categoría para ver sus productos." : "Pronto compartiremos los productos del taller."}</p>
        <Link className={clasesBoton("principal")} href="/catalogo/busqueda"><Search size={18} aria-hidden="true" />Buscar productos en el catálogo</Link>
      </div>
      <Divisor icono={Gift} className="mb-5 max-w-5xl" />
      <div className={`max-w-5xl ${rejillaTres}`}>
        {categorias.map(categoria => <TarjetaCategoria key={categoria.id} categoria={categoria} resumida />)}
      </div>
      <Divisor className="mt-7 max-w-5xl" />
    </MarcoSeccion>
  );
}
