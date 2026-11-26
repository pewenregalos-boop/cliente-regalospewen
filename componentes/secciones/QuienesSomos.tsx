import { HeartHandshake } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import MarcoSeccion from "../base/MarcoSeccion";
import TituloSeccion from "../base/TituloSeccion";

export default function QuienesSomos({ instagram, impresiones }: { instagram: string; impresiones: string }) {
  return (
    <MarcoSeccion id="quienes-somos" className="historia">
      <div className="historia-portada">
        <div>
          <TituloSeccion icono={HeartHandshake} rotulo="Quiénes somos">Una microempresa familiar</TituloSeccion>
          <p className="historia-entrada">Regalos Pewen es un emprendimiento familiar que renace del deseo de responder a las necesidades de las personas y empresas de Tomé, comuna que elegimos como nuestro hogar a comienzos de 2024.</p>
        </div>
        <figure className="lamina historia-retrato">
          <img src="/image/WhatsApp Image 2026-11-19 at 23.15.38.jpeg" width="640" height="640" loading="lazy" alt="Ilustración de la familia de Regalos Pewen en su taller de Tomé, junto a sus regalos personalizados" />
          <figcaption className="lamina-meta"><span>Regalos Pewen</span><span className="puntos" aria-hidden="true" /><span>Tomé · Biobío</span></figcaption>
        </figure>
      </div>
      <div className="historia-relato">
        <p>Somos parte de Universo Pewen, un proyecto que reúne nuestros tres emprendimientos familiares: Regalos Pewen, enfocado en la creación de productos y regalos personalizados; Impresiones Pewen, dedicado a la papelería y los servicios de impresión; y Püran Pewen, orientado al entretenimiento y la diversión familiar.</p>
        <p>En Regalos Pewen trabajamos para ofrecer soluciones personalizadas tanto a particulares como a empresas, adaptándonos a sus ideas, necesidades y proyectos.</p>
        <p>Creemos que cada cliente y cada proyecto merecen una atención especial. Por eso, ponemos dedicación en cada detalle, buscando entregar productos de calidad, un servicio responsable junto a una atención cercana y personalizada.</p>
        <p>Más que ofrecer productos, queremos construir relaciones de confianza, crecer junto a nuestra comunidad y ser parte de esos momentos y proyectos que son importantes para nuestros clientes.</p>
        <aside className="servicio">
          <div>
            <h3>Síguenos en nuestras redes</h3>
            <div className="contactos">
              <EnlaceExterno href={instagram} rel="noopener noreferrer" aria-label="Instagram de Regalos Pewen"><Icono nombre="instagram" />@regalos.pewen</EnlaceExterno>
              <EnlaceExterno href={impresiones} rel="noopener noreferrer" aria-label="Instagram de Impresiones Pewen"><Icono nombre="instagram" />@impresiones.pewen</EnlaceExterno>
              <EnlaceExterno href="https://www.instagram.com/puran.pewen/" rel="noopener noreferrer" aria-label="Instagram de Püran Pewen"><Icono nombre="instagram" />@puran.pewen</EnlaceExterno>
            </div>
          </div>
        </aside>
      </div>
    </MarcoSeccion>
  );
}
