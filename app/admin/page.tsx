import Panel from "../../componentes/admin/Panel";
import { enlace, tituloPagina } from "../../componentes/base/estilos";

export const metadata = { title: "Administrar · Regalos Pewen", robots: { index: false, follow: false } };
export default function Administracion() {
  return <main className="mx-auto w-panel flex-1 pb-16 pt-6 [overflow-wrap:anywhere]">
    <Link className={enlace} href="/">← Volver al sitio</Link>
    <h1 className={tituloPagina}>Administrar el taller</h1>
    <Panel />
  </main>;
}
import Link from "next/link";
