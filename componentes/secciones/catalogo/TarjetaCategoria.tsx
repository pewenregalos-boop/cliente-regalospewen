import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CategoriaInicio } from "../../../modules/inicio/repository";
import { foco, texto, titulo as estiloTitulo } from "../../base/estilos";
import { rutaCategoria } from "../../catalogo/rutas";

interface Props {
  categoria: Pick<CategoriaInicio, "titulo" | "slug" | "clave" | "alt" | "descripcion">;
  nivel?: "h2" | "h3";
  resumida?: boolean;
}

export default function TarjetaCategoria({ categoria: { titulo, slug, clave, alt, descripcion }, nivel: Titulo = "h3", resumida = false }: Props) {
  return (
    <Link className={`group flex h-full min-w-0 flex-col rounded-tarjeta border border-marca-fuerte bg-marco p-2.5 no-underline shadow-lamina [overflow-wrap:anywhere] motion-safe:transition-transform motion-safe:duration-200 motion-safe:fine-pointer:hover:-translate-y-1 ${foco}`} href={rutaCategoria(slug)} aria-label={`Ver categoría ${titulo}`}>
      <div className="overflow-hidden rounded-[1.25rem] bg-marca-fondo">
        <img src={clave ? `/api/imagenes/${clave}` : "/regalo.svg"} width="480" height="360" alt={alt ?? ""} loading="lazy" className="aspect-[4/3] h-auto w-full object-cover contrast-foto saturate-foto motion-safe:transition-transform motion-safe:duration-300 motion-safe:fine-pointer:group-hover:scale-105" />
      </div>
      <div className="mt-2.5 flex flex-1 flex-col items-start rounded-[1.25rem] bg-brillo p-4">
        <Titulo className={`${estiloTitulo} text-[1.5rem] tracking-[-.03em]`}>{titulo}</Titulo>
        {descripcion.trim() && <p className={`mt-2 text-[.92rem] leading-[1.45] ${resumida ? "line-clamp-2" : ""} ${texto}`}>{descripcion}</p>}
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-rosado px-4 py-2 text-[.92rem] font-semibold text-marca-texto group-hover:bg-intenso group-hover:text-marca-fondo">Ver productos<ArrowRight size={16} aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  );
}
