import { Gift } from "lucide-react";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaCategoria from "./TarjetaCategoria";

import type { Categoria } from "../../../data/tienda";

export default function CatalogoSinCompra({ categorias }: { categorias: Categoria[] }) {
  return (
    <MarcoSeccion id="catalogo">
      <TituloSeccion icono={Gift} rotulo="Hecho a pedido">Catálogo</TituloSeccion>
      <p className="nota">Elige una categoría y conversemos por WhatsApp. Cada pedido se cotiza contigo.</p>
      <div className="categorias">
        {categorias.map(categoria => <TarjetaCategoria key={categoria.slug} categoria={categoria} />)}
      </div>
    </MarcoSeccion>
  );
}
