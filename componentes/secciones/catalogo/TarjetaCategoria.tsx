import { cotizarCategoria } from "../../../data/tienda";
import type { CategoriaInicio } from "../../../modules/inicio/repository";
import EnlaceExterno from "../../base/EnlaceExterno";
import Icono from "../../base/Icono";

const pesos = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" });

export default function TarjetaCategoria({ categoria: { titulo, clave, alt, descripcion, productos } }: { categoria: CategoriaInicio }) {
  return (
    <article className="tarjeta">
      <img src={clave ? `/api/imagenes/${clave}` : "/regalo.svg"} width="480" height="200" alt={alt ?? ""} loading="lazy" />
      <div>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        {productos.map(p => <div key={p.id}>
          {p.clave && <img src={`/api/imagenes/${p.clave}`} loading="lazy" alt={p.alt ?? ""} />}
          <h4>{p.titulo}</h4><p>{p.descripcion}</p>
          <p>{p.precio === null ? "Precio a cotizar" : pesos.format(p.precio)}{p.estado === "agotado" && " · Agotado"}</p>
        </div>)}
        <EnlaceExterno href={cotizarCategoria(titulo)} aria-label={`Cotizar por WhatsApp: ${titulo}`}>
          <Icono nombre="chat" />Cotizar por WhatsApp
        </EnlaceExterno>
      </div>
    </article>
  );
}
