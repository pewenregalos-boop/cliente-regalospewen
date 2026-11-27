import type { CategoriaInicio } from "../../../modules/inicio/repository";
import Link from "next/link";
import { foco, texto, titulo as estiloTitulo } from "../../base/estilos";
import { rutaCategoria } from "../../catalogo/rutas";

export default function TarjetaCategoria({ categoria: { titulo, slug, clave, alt, descripcion } }: { categoria: CategoriaInicio }) {
  return (
    <Link className={`block min-w-0 overflow-hidden rounded-xl border border-marca-borde bg-marca-superficie no-underline [overflow-wrap:anywhere] hover:border-marca-acento ${foco}`} href={rutaCategoria(slug)} aria-label={`Ver categoría ${titulo}`}>
      <img src={clave ? `/api/imagenes/${clave}` : "/regalo.svg"} width="480" height="200" alt={alt ?? ""} loading="lazy" className="aspect-[12/5] h-auto w-full object-cover" />
      <div className="px-4 pb-4 pt-[.85rem]">
        <h3 className={`${estiloTitulo} text-[1.35rem] tracking-[-.03em]`}>{titulo}</h3>
        {descripcion.trim() && <p className={`mt-[.4rem] line-clamp-2 text-[.92rem] leading-[1.45] ${texto}`}>{descripcion}</p>}
      </div>
    </Link>
  );
}
