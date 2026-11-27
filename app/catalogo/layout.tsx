import type { ReactNode } from "react";
import Navegacion from "../../componentes/Navegacion";
import { secciones, tienda } from "../../data/tienda";
import { contenedor } from "../../componentes/base/estilos";

export default function LayoutCatalogo({ children }: { children: ReactNode }) {
  return <>
    <Navegacion secciones={secciones} whatsapp={tienda.whatsapp} enCatalogo />
    <main id="contenido" tabIndex={-1} className="flex-1 pb-16 pt-[calc(68px+1.5rem)] [overflow-wrap:anywhere] escritorio:ml-indice escritorio:pt-8">
      <div className={`${contenedor} motion-safe:animate-aparecer`}>{children}</div>
    </main>
  </>;
}
