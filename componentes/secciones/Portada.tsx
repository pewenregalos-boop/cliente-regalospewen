import { Store } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import TituloSeccion from "../base/TituloSeccion";
import Carrusel from "../base/Carrusel/Carrusel";
import { clasesBoton } from "../base/Boton/estilos";
import { contenedor, enlaceIcono, texto } from "../base/estilos";
import ComposicionFotos from "./ComposicionFotos";
import type { LaminaFotos } from "../../data/tienda";

export default function Portada({ whatsapp, fotos, noticia, producto }: {
  whatsapp: string; fotos: LaminaFotos[]; noticia?: string; producto?: string;
}) {
  return (
    <section id="portada" className="border-b border-marca-borde bg-portada escritorio:content-center escritorio:self-stretch">
      <div className={`${contenedor} grid grid-cols-1 items-center gap-6 py-[2.6rem] motion-safe:animate-aparecer tablet:grid-cols-[.82fr_1fr] tablet:gap-[clamp(1.5rem,4vw,4rem)] tablet:py-[clamp(3rem,6vw,6rem)] [&_h1_em]:text-marca-acento tablet:[&_h1_em]:block`}>
        <div className="min-w-0">
          <TituloSeccion icono={Store} rotulo="Microempresa Familiar" nivel="h1">Regalos <em>Pewen</em></TituloSeccion>
          <p className="mb-3 font-serif text-[1.4rem] italic leading-[1.35] text-marca-acento">Calidad en cada detalle, compromiso en cada entrega</p>
          <p className={`max-w-lg text-[1.15rem] ${texto}`}>Regalos, artículos personalizados y corporativos hechos con dedicación, comprometidos con la calidad</p>
          <div className="mt-[1.8rem] flex flex-wrap items-center gap-3">
            <a className={clasesBoton("principal")} href="#catalogo"><Icono nombre="regalo" />Ver catálogo</a>
            <EnlaceExterno className={clasesBoton("secundario")} href={whatsapp}><Icono nombre="chat" />Escríbenos por WhatsApp</EnlaceExterno>
          </div>
          {(noticia || producto) && <div className="mt-[1.4rem] grid justify-items-start gap-[.65rem]">
            {noticia && <a className={enlaceIcono} href="#novedades">Última noticia: {noticia}</a>}
            {producto && <a className={enlaceIcono} href="#catalogo">En el catálogo: {producto}</a>}
          </div>}
        </div>
        <Carrusel nombre="Fotos de Regalos Pewen" className="relative isolate overflow-hidden rounded-tarjeta border border-marca-fuerte bg-marco p-[1.2rem] shadow-lamina" diapositivas={fotos.map((lamina, i) => ({
          id: `${i}`,
          contenido: <ComposicionFotos lamina={lamina} />,
        }))} />
      </div>
    </section>
  );
}
