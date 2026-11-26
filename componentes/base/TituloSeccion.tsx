import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface TituloSeccionProps {
  icono: LucideIcon;
  rotulo: string;
  nivel?: "h1" | "h2";
  children: ReactNode;
}

export default function TituloSeccion({ icono: Icono, rotulo, nivel: Titulo = "h2", children }: TituloSeccionProps) {
  return (
    <>
      <p className="rotulo">
        <Icono size={22} strokeWidth={1.7} aria-hidden="true" />
        {rotulo}<span className="puntos" aria-hidden="true" />
      </p>
      <Titulo>{children}</Titulo>
    </>
  );
}
