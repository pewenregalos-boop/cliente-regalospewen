import { Newspaper } from "lucide-react";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaNovedad from "./TarjetaNovedad";
import { texto } from "../../base/estilos";

import type { NoticiaInicio } from "../../../modules/inicio/repository";

export default function Novedades({ elementos }: { elementos: NoticiaInicio[] }) {
  return (
    <MarcoSeccion id="novedades" franja>
      <TituloSeccion icono={Newspaper} rotulo="Desde el taller">Novedades</TituloSeccion>
      {elementos.length ? (
          <div className="grid grid-cols-1 gap-5 tablet:grid-cols-2">
            {elementos.map(novedad => <TarjetaNovedad key={novedad.id} novedad={novedad} />)}
          </div>
      ) : <p className={texto}>Pronto compartiremos nuevas ideas del taller. ¡Gracias por pasar!</p>}
    </MarcoSeccion>
  );
}
