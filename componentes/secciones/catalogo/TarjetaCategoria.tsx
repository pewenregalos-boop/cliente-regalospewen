import { cotizarCategoria } from "../../../data/tienda";
import type { CategoriaInicio } from "../../../modules/inicio/repository";
import EnlaceExterno from "../../base/EnlaceExterno";
import Icono from "../../base/Icono";
import Link from "next/link";
import PrecioProducto from "../../catalogo/PrecioProducto";
import { rutaCategoria, rutaProducto } from "../../catalogo/rutas";

export default function TarjetaCategoria({ categoria: { titulo, slug, clave, alt, descripcion, productos } }: { categoria: CategoriaInicio }) {
  return (
    <article className="tarjeta">
      <img src={clave ? `/api/imagenes/${clave}` : "/regalo.svg"} width="480" height="200" alt={alt ?? ""} loading="lazy" />
      <div>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        {productos.map(p => <div key={p.id}>
          {p.clave && <img src={`/api/imagenes/${p.clave}`} loading="lazy" alt={p.alt ?? ""} />}
          <h4><Link href={rutaProducto(p.id)}>{p.titulo}</Link></h4><p>{p.descripcion}</p>
          <PrecioProducto precio={p.precio} estado={p.estado} />
        </div>)}
        <Link href={rutaCategoria(slug)} aria-label={`Ver categoría ${titulo}`}>Ver categoría</Link>
        <EnlaceExterno href={cotizarCategoria(titulo)} aria-label={`Cotizar por WhatsApp: ${titulo}`}>
          <Icono nombre="chat" />Cotizar por WhatsApp
        </EnlaceExterno>
      </div>
    </article>
  );
}
