import type { CategoriaInicio } from "../../../modules/inicio/repository";
import Link from "next/link";
import { rutaCategoria } from "../../catalogo/rutas";

export default function TarjetaCategoria({ categoria: { titulo, slug, clave, alt } }: { categoria: CategoriaInicio }) {
  return (
    <Link className="categoria-portada" href={rutaCategoria(slug)} aria-label={`Ver categoría ${titulo}`} title={titulo}>
      <img src={clave ? `/api/imagenes/${clave}` : "/regalo.svg"} width="480" height="200" alt={alt ?? ""} loading="lazy" />
    </Link>
  );
}
