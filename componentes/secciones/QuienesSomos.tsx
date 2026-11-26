import { HeartHandshake } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import MarcoSeccion from "../base/MarcoSeccion";
import TituloSeccion from "../base/TituloSeccion";

export default function QuienesSomos({ impresiones }: { impresiones: string }) {
  return (
    <MarcoSeccion id="quienes-somos" className="historia">
      <TituloSeccion icono={HeartHandshake} rotulo="Quiénes somos">Un taller de familia.</TituloSeccion>
      <p>Somos un emprendimiento familiar de Tomé. Hacemos regalos y artículos personalizados para negocios, cumpleaños y ocasiones especiales. Nos cuentas tu idea y conversamos directamente contigo sobre los materiales y el diseño.</p>
      <aside className="servicio">
        <div><small>También en el taller</small><h3>Impresiones Pewen</h3></div>
        <EnlaceExterno href={impresiones}><Icono nombre="instagram" />Ver Instagram</EnlaceExterno>
      </aside>
    </MarcoSeccion>
  );
}
