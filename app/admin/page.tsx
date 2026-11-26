import Panel from "../../componentes/admin/Panel";
import "./panel.css";

export const metadata = { title: "Administrar · Regalos Pewen", robots: { index: false, follow: false } };
export default function Administracion() {
  return <main className="panel wrap">
    <Link href="/">← Volver al sitio</Link>
    <h1>Administrar el taller</h1>
    <Panel />
  </main>;
}
import Link from "next/link";
