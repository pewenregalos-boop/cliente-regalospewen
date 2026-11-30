import { MapPin } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import Divisor from "../base/Divisor";
import MarcoSeccion from "../base/MarcoSeccion";
import TituloSeccion from "../base/TituloSeccion";
import { enlaceIcono, rejillaDos, texto, titulo3 } from "../base/estilos";
import type { Entrega, Horario } from "../../data/tienda";

export default function UbicacionHorarios({ entregas, horarios }: { entregas: Entrega[]; horarios: Horario[] }) {
  return (
    <MarcoSeccion id="ubicacion" franja>
      <TituloSeccion icono={MapPin} rotulo="Ubicación y horarios">¿Cómo obtengo mi producto?</TituloSeccion>
      <Divisor icono={MapPin} className="mb-6 max-w-5xl" />
      <div className={rejillaDos}>
        <ol className="m-0 grid list-decimal gap-4 pl-5 marker:text-marca-acento">
          {entregas.map((entrega) => (
            <li key={entrega.titulo}>
              <strong>{entrega.titulo}</strong>
              <p className={texto}>{entrega.detalle}</p>
              {entrega.puntos && <ul className="mt-2 grid list-none gap-2 p-0">
                {entrega.puntos.map((punto) => (
                  <li key={punto.nombre}>
                    <EnlaceExterno className={enlaceIcono} href={punto.mapa}><Icono nombre="pin" />{punto.nombre}</EnlaceExterno>
                  </li>
                ))}
              </ul>}
            </li>
          ))}
        </ol>
        <table className="w-full border-collapse text-left">
          <caption className={`${titulo3} mb-[.8rem] text-left`}>Horarios de atención</caption>
          <tbody>
            {horarios.map(([dia, hora]) => (
              <tr key={dia} className="border-b border-marca-borde">
                <th scope="row" className="py-[.8rem] font-medium">{dia}</th>
                <td className="py-[.8rem] text-right">{hora}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Divisor className="mt-7 max-w-5xl" />
    </MarcoSeccion>
  );
}
