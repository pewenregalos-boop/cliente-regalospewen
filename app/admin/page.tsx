import Panel from "../../componentes/admin/Panel";
import "./panel.css";

export const metadata = { title: "Administrar · Regalos Pewen", robots: { index: false, follow: false } };
export default function Administracion() {
  return <main className="panel wrap">
    <a href="/">← Volver al sitio</a>
    <h1>Administrar el taller</h1>
    <Panel />
  </main>;
}
