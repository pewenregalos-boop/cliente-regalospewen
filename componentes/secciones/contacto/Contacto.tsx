import { MessagesSquare } from "lucide-react";
import EnlaceExterno from "../../base/EnlaceExterno";
import Icono from "../../base/Icono";
import Divisor from "../../base/Divisor";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import FormularioCotizacion from "./FormularioCotizacion";
import { clasesBoton } from "../../base/Boton/estilos";
import { enlaceIcono, rejillaDos, texto } from "../../base/estilos";

import type { Tienda } from "../../../data/tienda";

export default function Contacto({ tienda }: { tienda: Tienda }) {
  return (
    <MarcoSeccion id="contacto">
      <TituloSeccion icono={MessagesSquare} rotulo="Contacto">Cuéntanos tu idea.</TituloSeccion>
      <Divisor icono={MessagesSquare} className="mb-6 max-w-5xl" />
      <div className={`${rejillaDos} !items-start`}>
        <div>
          <p className={texto}>Envíanos una consulta para cotizar. Si prefieres conversar, escríbenos directamente.</p>
          <div className="mt-[1.4rem] grid justify-items-start gap-[.65rem]">
            <EnlaceExterno className={clasesBoton("whatsapp")} href={tienda.whatsapp}><Icono nombre="chat" />WhatsApp · {tienda.telefono}</EnlaceExterno>
            <EnlaceExterno className={enlaceIcono} href={`mailto:${tienda.correo}`}><Icono nombre="correo" />{tienda.correo}</EnlaceExterno>
            <EnlaceExterno className={enlaceIcono} href={tienda.instagram}><Icono nombre="instagram" />@regalos.pewen</EnlaceExterno>
          </div>
        </div>
        <FormularioCotizacion />
      </div>
      <Divisor className="mt-7 max-w-5xl" />
    </MarcoSeccion>
  );
}
