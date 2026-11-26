import { Boxes, Newspaper, Tags } from "lucide-react";
import { nombres, type Tipo } from "./modelo";

const iconos = { categorias: Tags, productos: Boxes, noticias: Newspaper };
const secciones: Tipo[] = ["categorias", "productos", "noticias"];

export default function MenuPanel({ actual, bloqueado, cambiar }: {
  actual: Tipo; bloqueado: boolean; cambiar: (seccion: Tipo) => void;
}) {
  return <div className="panel-menu" role="group" aria-label="Secciones de administración">
    {secciones.map(seccion => {
      const Icono = iconos[seccion];
      return <button key={seccion} type="button" disabled={bloqueado} aria-pressed={actual === seccion}
        onClick={() => cambiar(seccion)}>
        <Icono size={19} aria-hidden="true" />{nombres[seccion]}
      </button>;
    })}
  </div>;
}
