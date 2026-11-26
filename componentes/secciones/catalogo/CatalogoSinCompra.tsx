import { Gift } from "lucide-react";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaCategoria from "./TarjetaCategoria";
import Link from "next/link";

import type { CategoriaInicio } from "../../../modules/inicio/repository";

export default function CatalogoSinCompra({ categorias }: { categorias: CategoriaInicio[] }) {
  return (
    <MarcoSeccion id="catalogo">
      <TituloSeccion icono={Gift} rotulo="Hecho a pedido">Catálogo</TituloSeccion>
      <p className="nota">{categorias.length ? "Elige una categoría y conversemos por WhatsApp. Cada pedido se cotiza contigo." : "Pronto compartiremos los productos del taller."}</p>
      <p className="nota"><Link href="/catalogo/busqueda">Buscar productos en el catálogo</Link></p>
      <div className="categorias">
        {categorias.map(categoria => <TarjetaCategoria key={categoria.id} categoria={categoria} />)}
      </div>
    </MarcoSeccion>
  );
}
