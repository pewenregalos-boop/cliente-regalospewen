import { Boxes, Newspaper, Tags } from "lucide-react";
import { nombres, type Tipo } from "./modelo";
import { foco } from "../base/estilos";

const iconos = { categorias: Tags, productos: Boxes, noticias: Newspaper };
const secciones: Tipo[] = ["categorias", "productos", "noticias"];

export default function MenuPanel({ actual, bloqueado, cambiar }: {
  actual: Tipo; bloqueado: boolean; cambiar: (seccion: Tipo) => void;
}) {
  return <div className="grid grid-cols-3 gap-[.35rem] rounded-[14px] border border-marca-borde bg-marca-superficie p-[.35rem]" role="group" aria-label="Secciones de administración">
    {secciones.map(seccion => {
      const Icono = iconos[seccion];
      return <button key={seccion} type="button" disabled={bloqueado} aria-pressed={actual === seccion}
        onClick={() => cambiar(seccion)}
        className={`flex min-h-11 cursor-pointer flex-col flex-wrap items-center justify-center gap-[.2rem] rounded-[10px] border border-transparent px-[.3rem] py-2 text-sm font-semibold text-marca-suave enabled:hover:bg-marca-fondo enabled:hover:text-marca-acento disabled:cursor-default disabled:opacity-65 aria-pressed:border-marca-borde aria-pressed:bg-marca-fondo aria-pressed:text-marca-acento aria-pressed:shadow-activo panel:flex-row panel:gap-x-2 ${foco}`}>
        <Icono size={19} aria-hidden="true" className="flex-none text-marca-acento" />{nombres[seccion]}
      </button>;
    })}
  </div>;
}
