import { texto } from "../base/estilos";
import type { Relato } from "../../data/tienda";

/** Imagen difuminada hacia el párrafo: arriba en celular, a la izquierda desde tablet. */
export default function TarjetaRelato({ relato }: { relato: Relato }) {
  return (
    <article className="flex h-full flex-col tablet:grid tablet:min-h-[22rem] tablet:grid-cols-[55%_45%]">
      <div className="relative aspect-[4/3] shrink-0 tablet:aspect-auto">
        <img src={relato.foto.src} alt={relato.foto.alt} width="800" height="600" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-marca-superficie/0 to-marca-superficie tablet:inset-y-0 tablet:left-auto tablet:h-auto tablet:w-3/5 tablet:bg-gradient-to-r" />
      </div>
      <p className={`self-center px-5 pb-14 pt-3 text-[1.05rem] leading-[1.7] tablet:py-12 tablet:pl-2 tablet:pr-20 ${texto}`}>{relato.texto}</p>
    </article>
  );
}
