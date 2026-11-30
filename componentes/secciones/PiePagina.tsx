import Credito from "../base/Credito";
import EnlaceExterno from "../base/EnlaceExterno";
import { contenedor, enlace } from "../base/estilos";

import type { Tienda } from "../../data/tienda";

export default function PiePagina({ tienda }: { tienda: Tienda }) {
  return (
    <footer className="border-y border-marca-borde bg-marca-superficie escritorio:ml-indice">
      <div className={`${contenedor} flex flex-wrap items-center justify-between gap-4 py-[1.6rem] text-[.85rem] text-marca-suave`}>
        <span>© {new Date().getFullYear()} {tienda.nombre}</span>
        <div className="flex flex-wrap gap-4">
          <EnlaceExterno className={enlace} href={tienda.instagram}>Regalos Pewen ↗</EnlaceExterno>
          <EnlaceExterno className={enlace} href={tienda.impresiones}>Impresiones Pewen ↗</EnlaceExterno>
        </div>
        <Credito className="escritorio:hidden" />
      </div>
    </footer>
  );
}
