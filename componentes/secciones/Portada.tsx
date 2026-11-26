import { Store } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import TituloSeccion from "../base/TituloSeccion";

export default function Portada({ whatsapp, noticia, producto }: { whatsapp: string; noticia?: string; producto?: string }) {
  return (
    <section id="portada" className="hero">
      <div className="wrap hero-grid">
        <div>
          <TituloSeccion icono={Store} rotulo="Microempresa Familiar" nivel="h1">Regalos <em>Pewen</em></TituloSeccion>
          <p className="lema">Calidad en cada detalle, compromiso en cada entrega</p>
          <p className="bajada">Regalos, artículos personalizados y corporativos hechos con dedicación, comprometidos con la calidad</p>
          <div className="acciones">
            <a className="btn principal" href="#catalogo"><Icono nombre="regalo" />Ver catálogo</a>
            <EnlaceExterno className="btn secundario" href={whatsapp}><Icono nombre="chat" />Escríbenos por WhatsApp</EnlaceExterno>
          </div>
          {(noticia || producto) && <div className="contactos">
            {noticia && <a href="#novedades">Última noticia: {noticia}</a>}
            {producto && <a href="#catalogo">En el catálogo: {producto}</a>}
          </div>}
        </div>
        <figure className="lamina">
          <div className="sello"><img src="/sello.webp" width="512" height="512" fetchPriority="high" alt="Logo de Regalos Pewen: dos araucarias negras sobre un círculo rosado" /></div>
          <figcaption className="lamina-meta"><span>Sello de la casa</span><span className="puntos" aria-hidden="true" /><span>Tomé · Biobío</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
