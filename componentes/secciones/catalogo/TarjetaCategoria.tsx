import type { CategoriaInicio } from "../../../modules/inicio/repository";
import Link from "next/link";
import { rutaCategoria } from "../../catalogo/rutas";

export default function TarjetaCategoria({ categoria: { titulo, slug, clave, alt, descripcion } }: { categoria: CategoriaInicio }) {
  return (
    <Link className="categoria-portada" href={rutaCategoria(slug)} aria-label={`Ver categoría ${titulo}`}>
      <img src={clave ? `/api/imagenes/${clave}` : "/regalo.svg"} width="480" height="200" alt={alt ?? ""} loading="lazy" />
      <div className="categoria-portada-texto">
        <h3>{titulo}</h3>
        {descripcion.trim() && <p>{descripcion}</p>}
      </div>
    </Link>
  );
}
