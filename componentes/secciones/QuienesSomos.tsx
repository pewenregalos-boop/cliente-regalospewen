import { HeartHandshake } from "lucide-react";
import EnlaceExterno from "../base/EnlaceExterno";
import Icono from "../base/Icono";
import Divisor from "../base/Divisor";
import MarcoSeccion from "../base/MarcoSeccion";
import TituloSeccion from "../base/TituloSeccion";
import Carrusel from "../base/Carrusel/Carrusel";
import TarjetaRelato from "./TarjetaRelato";
import { enlaceIcono, lamina, laminaPie, puntos, titulo3 } from "../base/estilos";
import type { Relato } from "../../data/tienda";

export default function QuienesSomos({ instagram, impresiones, relatos }: {
  instagram: string; impresiones: string; relatos: Relato[];
}) {
  return (
    <MarcoSeccion id="quienes-somos" className="max-w-5xl">
      <div className="grid grid-cols-1 items-center gap-6 tablet:grid-cols-[minmax(0,1.2fr)_minmax(0,.85fr)] tablet:gap-[clamp(2rem,5vw,5rem)]">
        <div>
          <TituloSeccion icono={HeartHandshake} rotulo="Quiénes somos">Una microempresa familiar</TituloSeccion>
          <p className="font-serif text-xl leading-[1.6]">Regalos Pewen es un emprendimiento familiar que renace del deseo de responder a las necesidades de las personas y empresas de Tomé, comuna que elegimos como nuestro hogar a comienzos de 2024.</p>
        </div>
        <figure className={`${lamina} w-[min(92%,20rem)] rotate-1 justify-self-center p-[clamp(.65rem,1.4vw,1rem)] motion-safe:animate-retrato tablet:w-[min(100%,25rem)]`}>
          <img src="/image/WhatsApp Image 2026-11-19 at 23.15.38.jpeg" width="640" height="640" loading="lazy" className="h-auto w-full rounded-lg" alt="Ilustración de la familia de Regalos Pewen en su taller de Tomé, junto a sus regalos personalizados" />
          <figcaption className={`${laminaPie} mt-[.65rem]`}><span>Regalos Pewen</span><span className={puntos} aria-hidden="true" /><span>Tomé · Biobío</span></figcaption>
        </figure>
      </div>
      <Divisor icono={HeartHandshake} className="my-[clamp(1.5rem,3vw,2.5rem)]" />
      <div>
        <Carrusel nombre="Nuestra historia" forma="relato" className="relative overflow-hidden rounded-tarjeta border border-marca-fuerte bg-marca-rubor shadow-lamina" diapositivas={relatos.map((relato, i) => ({
          id: `${i}`,
          contenido: <TarjetaRelato relato={relato} />,
        }))} />
        <aside className="mx-auto mt-6 max-w-3xl rounded-lg border-l-[3px] border-marca-fuerte bg-marca-superficie p-5">
          <h3 className={`${titulo3} mt-[.3rem]`}>Síguenos en nuestras redes</h3>
          <div className="mt-[1.4rem] grid justify-items-start gap-[.65rem]">
            <EnlaceExterno className={enlaceIcono} href={instagram} rel="noopener noreferrer" aria-label="Instagram de Regalos Pewen"><Icono nombre="instagram" />@regalos.pewen</EnlaceExterno>
            <EnlaceExterno className={enlaceIcono} href={impresiones} rel="noopener noreferrer" aria-label="Instagram de Impresiones Pewen"><Icono nombre="instagram" />@impresiones.pewen</EnlaceExterno>
            <EnlaceExterno className={enlaceIcono} href="https://www.instagram.com/puran.pewen/" rel="noopener noreferrer" aria-label="Instagram de Püran Pewen"><Icono nombre="instagram" />@puran.pewen</EnlaceExterno>
          </div>
        </aside>
      </div>
      <Divisor className="mt-8" />
    </MarcoSeccion>
  );
}
