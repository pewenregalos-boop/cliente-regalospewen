import type { ReactNode } from "react";
import Navegacion from "../../componentes/Navegacion";
import { secciones, tienda } from "../../data/tienda";
import "./catalogo.css";

export default function LayoutCatalogo({ children }: { children: ReactNode }) {
  return <>
    <Navegacion secciones={secciones} whatsapp={tienda.whatsapp} enCatalogo />
    <main id="contenido" tabIndex={-1} className="catalogo-publico">
      <div className="wrap">{children}</div>
    </main>
  </>;
}
