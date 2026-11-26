import { Newspaper } from "lucide-react";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaNovedad from "./TarjetaNovedad";

import type { NoticiaInicio } from "../../../modules/inicio/repository";

export default function Novedades({ elementos }: { elementos: NoticiaInicio[] }) {
  return (
    <MarcoSeccion id="novedades" franja>
      <TituloSeccion icono={Newspaper} rotulo="Desde el taller">Novedades</TituloSeccion>
      {elementos.length ? (
          <div className="noticias">
            {elementos.map(novedad => <TarjetaNovedad key={novedad.id} novedad={novedad} />)}
          </div>
      ) : <p>Pronto compartiremos nuevas ideas del taller. ¡Gracias por pasar!</p>}
    </MarcoSeccion>
  );
}
