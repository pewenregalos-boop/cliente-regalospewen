import type { ReactNode } from "react";

interface MarcoSeccionProps {
  id: string;
  franja?: boolean;
  className?: string;
  children: ReactNode;
}

export default function MarcoSeccion({ id, franja = false, className = "", children }: MarcoSeccionProps) {
  const contenedor = `wrap bloque ${className}`.trim();
  if (franja) {
    return <section id={id} className="franja"><div className={contenedor}>{children}</div></section>;
  }
  return <section id={id} className={contenedor}>{children}</section>;
}
