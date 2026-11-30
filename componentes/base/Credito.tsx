import { CodeXml } from "lucide-react";
import EnlaceExterno from "./EnlaceExterno";
import { enlace } from "./estilos";
import { credito } from "../../data/tienda";

export default function Credito({ className = "" }: { className?: string }) {
  return (
    <EnlaceExterno className={`text-[.78rem] font-semibold text-marca-suave ${enlace} ${className}`} href={credito.url}>
      <CodeXml size={15} aria-hidden="true" className="mr-1.5 inline-block align-[-.2em] text-marca-acento" />{credito.texto}
    </EnlaceExterno>
  );
}
