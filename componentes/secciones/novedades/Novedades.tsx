import { Newspaper } from "lucide-react";
import Divisor from "../../base/Divisor";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import TarjetaNovedad from "./TarjetaNovedad";
import { rejillaTres, texto } from "../../base/estilos";

import type { NoticiaInicio } from "../../../modules/inicio/repository";

export default function Novedades({ elementos }: { elementos: NoticiaInicio[] }) {
  // Vienen ordenadas por fecha: la primera es la más reciente.
  const [ultima, ...anteriores] = elementos;
  return (
    <MarcoSeccion id="novedades" franja>
      <TituloSeccion icono={Newspaper} rotulo="Desde el taller">Novedades</TituloSeccion>
      <Divisor icono={Newspaper} className="mb-6 max-w-5xl" />
      {ultima ? (
        <div className="grid max-w-5xl gap-6">
          <TarjetaNovedad novedad={ultima} destacada />
          {anteriores.length > 0 && (
            <div className={rejillaTres}>
              {anteriores.map(novedad => <TarjetaNovedad key={novedad.id} novedad={novedad} />)}
            </div>
          )}
        </div>
      ) : <p className={texto}>Pronto compartiremos nuevas ideas del taller. ¡Gracias por pasar!</p>}
      <Divisor className="mt-7 max-w-5xl" />
    </MarcoSeccion>
  );
}
