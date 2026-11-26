import { MapPin } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import MarcoSeccion from "../base/MarcoSeccion";
import TituloSeccion from "../base/TituloSeccion";

import type { Horario } from "../../data/tienda";

export default function UbicacionHorarios({ calle, mapa, horarios }: { calle: string; mapa: string; horarios: Horario[] }) {
  return (
    <MarcoSeccion id="ubicacion" franja className="dos">
      <div>
        <TituloSeccion icono={MapPin} rotulo="Ubicación y horarios">Visítanos en Tomé.</TituloSeccion>
        <address>{calle}, Tomé<br />Región del Biobío · CP 4160000</address>
        <EnlaceExterno className="btn secundario" href={mapa}><Icono nombre="pin" />Cómo llegar</EnlaceExterno>
      </div>
      <table>
        <caption>Horarios de atención</caption>
        <tbody>
          {horarios.map(([dia, hora]) => (
            <tr key={dia}><th scope="row">{dia}</th><td>{hora === "Cerrado" ? <strong>{hora}</strong> : hora}</td></tr>
          ))}
        </tbody>
      </table>
    </MarcoSeccion>
  );
}
