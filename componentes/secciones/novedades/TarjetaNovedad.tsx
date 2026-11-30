import { CalendarDays, Sparkles } from "lucide-react";
import type { NoticiaInicio } from "../../../modules/inicio/repository";

import { texto, titulo, titulo3 } from "../../base/estilos";

const fechaCL = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" });

/** La destacada ocupa todo el ancho, con la foto enmarcada al lado del texto. */
export default function TarjetaNovedad({ novedad: { titulo: nombre, clave, alt, fecha, descripcion }, destacada = false }: { novedad: NoticiaInicio; destacada?: boolean }) {
  const dia = fecha.slice(0, 10);
  return (
    <article className={`min-w-0 overflow-hidden rounded-tarjeta border border-marca-fuerte bg-brillo shadow-lamina [overflow-wrap:anywhere] ${destacada ? "grid grid-cols-1 tablet:grid-cols-[1fr_1.1fr]" : "flex flex-col"}`}>
      <div className="bg-marco p-2.5">
        <img src={clave ? `/api/imagenes/${clave}` : "/papeleria.svg"} width="480" height="360" loading="lazy" alt={alt ?? ""} className="aspect-[4/3] h-full w-full rounded-[1.25rem] object-cover contrast-foto saturate-foto" />
      </div>
      <div className={destacada ? "self-center p-6 escritorio:p-9" : "flex-1 p-5"}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {destacada && <span className="inline-flex items-center gap-1.5 rounded-full bg-intenso px-3 py-1 text-[.82rem] font-semibold text-marca-fondo"><Sparkles size={14} aria-hidden="true" />Lo último</span>}
          <time dateTime={dia} className="inline-flex items-center gap-1.5 text-[.85rem] font-semibold text-marca-fucsia"><CalendarDays size={15} aria-hidden="true" />{fechaCL.format(new Date(`${dia}T12:00:00Z`))}</time>
        </div>
        <h3 className={`my-3 ${destacada ? `${titulo} text-[clamp(1.9rem,3vw,2.6rem)] tracking-[-.04em]` : titulo3}`}>{nombre}</h3>
        <span className="mb-3 block h-1 w-14 rounded-full bg-rosado" aria-hidden="true" />
        <p className={`leading-relaxed ${destacada ? "text-[1.05rem]" : "text-[.95rem]"} ${texto}`}>{descripcion}</p>
      </div>
    </article>
  );
}
