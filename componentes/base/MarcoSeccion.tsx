import type { ReactNode } from "react";
import { bloque, contenedor } from "./estilos";

interface MarcoSeccionProps {
  id: string;
  franja?: boolean;
  className?: string;
  children: ReactNode;
}

export default function MarcoSeccion({ id, franja = false, className = "", children }: MarcoSeccionProps) {
  const clases = `${contenedor} ${bloque} motion-safe:animate-aparecer ${className}`.trim();
  if (franja) {
    return (
      <section id={id} className="border-y border-marca-borde bg-marca-superficie escritorio:content-center escritorio:self-stretch">
        <div className={clases}>{children}</div>
      </section>
    );
  }
  return <section id={id} className={clases}>{children}</section>;
}
