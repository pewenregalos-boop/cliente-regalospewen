import { Newspaper } from "lucide-react";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaNovedad from "./TarjetaNovedad";

import type { Novedad } from "../../../data/tienda";

export default function Novedades({ elementos }: { elementos: Novedad[] }) {
  return (
    <MarcoSeccion id="novedades" franja>
      <TituloSeccion icono={Newspaper} rotulo="Desde el taller">Novedades</TituloSeccion>
      {elementos.length ? (
        <>
          <p className="nota">Publicaciones de ejemplo · contenido editable.</p>
          <div className="noticias">
            {elementos.map(novedad => <TarjetaNovedad key={novedad.titulo} novedad={novedad} />)}
          </div>
        </>
      ) : <p>Pronto compartiremos nuevas ideas del taller. ¡Gracias por pasar!</p>}
    </MarcoSeccion>
  );
}
