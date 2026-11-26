import EnlaceExterno from "../base/EnlaceExterno";

import type { Tienda } from "../../data/tienda";

export default function PiePagina({ tienda }: { tienda: Tienda }) {
  return (
    <footer>
      <div className="wrap pie">
        <span>© {new Date().getFullYear()} {tienda.nombre}</span>
        <div>
          <EnlaceExterno href={tienda.instagram}>Regalos Pewen ↗</EnlaceExterno>
          <EnlaceExterno href={tienda.impresiones}>Impresiones Pewen ↗</EnlaceExterno>
        </div>
      </div>
    </footer>
  );
}
