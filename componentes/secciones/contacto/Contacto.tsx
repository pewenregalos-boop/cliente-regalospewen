import { MessagesSquare } from "lucide-react";
import EnlaceExterno from "../../base/EnlaceExterno";
import Icono from "../../base/Icono";
import MarcoSeccion from "../../base/MarcoSeccion";
import TituloSeccion from "../../base/TituloSeccion";
import FormularioCotizacion from "./FormularioCotizacion";

import type { Tienda } from "../../../data/tienda";

export default function Contacto({ tienda }: { tienda: Tienda }) {
  return (
    <MarcoSeccion id="contacto" className="dos">
      <div>
        <TituloSeccion icono={MessagesSquare} rotulo="Contacto">Cuéntanos tu idea.</TituloSeccion>
        <p>Envíanos una consulta para cotizar. Si prefieres conversar, escríbenos directamente.</p>
        <div className="contactos">
          <EnlaceExterno className="btn wa" href={tienda.whatsapp}><Icono nombre="chat" />WhatsApp · {tienda.telefono}</EnlaceExterno>
          <EnlaceExterno href={`mailto:${tienda.correo}`}><Icono nombre="correo" />{tienda.correo}</EnlaceExterno>
          <EnlaceExterno href={tienda.instagram}><Icono nombre="instagram" />@regalos.pewen</EnlaceExterno>
        </div>
      </div>
      <FormularioCotizacion />
    </MarcoSeccion>
  );
}
