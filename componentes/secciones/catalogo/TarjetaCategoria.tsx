import { cotizarCategoria, type Categoria } from "../../../data/tienda";
import EnlaceExterno from "../../base/EnlaceExterno";
import Icono from "../../base/Icono";

export default function TarjetaCategoria({ categoria: { nombre, imagen, alt, incluye } }: { categoria: Categoria }) {
  return (
    <article className="tarjeta">
      <img src={imagen} width="480" height="200" alt={alt} loading="lazy" />
      <div>
        <h3>{nombre}</h3>
        <p>{incluye}</p>
        <EnlaceExterno href={cotizarCategoria(nombre)} aria-label={`Cotizar por WhatsApp: ${nombre}`}>
          <Icono nombre="chat" />Cotizar por WhatsApp
        </EnlaceExterno>
      </div>
    </article>
  );
}
