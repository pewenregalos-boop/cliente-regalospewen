import type { NoticiaInicio } from "../../../modules/inicio/repository";

import { texto, titulo3 } from "../../base/estilos";

const fechaCL = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" });

export default function TarjetaNovedad({ novedad: { titulo, clave, alt, fecha, descripcion } }: { novedad: NoticiaInicio }) {
  const dia = fecha.slice(0, 10);
  return (
    <article className="block gap-[1.2rem] border-t border-marca-borde pt-[1.2rem] escritorio:grid escritorio:grid-cols-[34%_1fr]">
      <img src={clave ? `/api/imagenes/${clave}` : "/papeleria.svg"} width="480" height="200" loading="lazy" alt={alt ?? ""} className="mb-[.8rem] h-auto w-full rounded-[10px] object-cover escritorio:mb-0 escritorio:h-full escritorio:max-h-[190px]" />
      <div>
        <time dateTime={dia} className={`text-[.82rem] font-medium ${texto}`}>{fechaCL.format(new Date(`${dia}T12:00:00Z`))}</time>
        <h3 className={`my-2 ${titulo3}`}>{titulo}</h3>
        <p className={`text-[.95rem] ${texto}`}>{descripcion}</p>
      </div>
    </article>
  );
}
