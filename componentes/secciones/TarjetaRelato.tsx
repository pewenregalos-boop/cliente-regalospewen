import { Gift, Sparkles, TreePine, Users } from "lucide-react";
import Divisor from "../base/Divisor";
import type { Relato } from "../../data/tienda";

const iconos = { arbol: TreePine, regalo: Gift, detalle: Sparkles, comunidad: Users };
const filtro = "contrast-foto saturate-foto";
// El difuminado es una máscara sobre la propia foto: así no queda línea al crecer el carrusel.
const sangre = `absolute inset-0 h-full w-full object-cover object-center ${filtro} [mask-image:linear-gradient(to_bottom,black_72%,transparent_99%)] tablet:[mask-image:linear-gradient(to_right,black_72%,transparent_99%)]`;

/** Separa el texto para resaltar las frases indicadas en los datos. */
function conDestacados(texto: string, frases: string[]) {
  const patron = new RegExp(`(${frases.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return texto.split(patron).map((parte, i) =>
    frases.includes(parte) ? (
      <strong key={i} className="font-extrabold text-marca-fucsia">{parte}</strong>
    ) : parte,
  );
}

/** Para imágenes que no se pueden recortar: enteras y sin filtros, sobre su mismo papel, que se difumina igual que las fotos. */
function Entera({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] shrink-0 overflow-hidden tablet:aspect-auto">
      <div className="absolute inset-0 bg-marca-papel pb-[8%] [mask-image:linear-gradient(to_bottom,black_80%,transparent_99%)] tablet:pb-9 tablet:pr-[14%] tablet:[mask-image:linear-gradient(to_right,black_76%,transparent_99%)]">
        <img src={src} alt={alt} loading="lazy" draggable={false} className="h-full w-full object-contain" />
      </div>
    </div>
  );
}

/** Foto difuminada hacia el párrafo: arriba en celular, a la izquierda desde tablet. */
export default function TarjetaRelato({ relato }: { relato: Relato }) {
  const { src, alt, completa } = relato.foto;
  const Icono = iconos[relato.icono];
  return (
    <article className="flex h-full flex-col tablet:grid tablet:min-h-[22rem] tablet:grid-cols-[55%_45%]">
      {completa ? <Entera src={src} alt={alt} /> : (
        <div className="relative aspect-[4/3] shrink-0 overflow-hidden tablet:aspect-auto">
          <img src={src} alt={alt} loading="lazy" draggable={false} className={sangre} />
        </div>
      )}
      <div className="self-center px-5 pb-14 pt-3 tablet:py-12 tablet:pl-4 tablet:pr-20">
        <Divisor icono={Icono} />
        <p className="my-4 font-relato text-[1.15rem] font-medium leading-[1.75] text-marca-texto">{conDestacados(relato.texto, relato.destacados)}</p>
        <Divisor />
      </div>
    </article>
  );
}
