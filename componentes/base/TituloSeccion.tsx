import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { puntos, titulo1, titulo2 } from "./estilos";

interface TituloSeccionProps {
  icono: LucideIcon;
  rotulo: string;
  nivel?: "h1" | "h2";
  children: ReactNode;
}

export default function TituloSeccion({ icono: Icono, rotulo, nivel: Titulo = "h2", children }: TituloSeccionProps) {
  return (
    <>
      <p className="flex items-center gap-[.7rem] text-[.88rem] font-medium tracking-[.015em] text-marca-suave">
        <Icono size={22} strokeWidth={1.7} aria-hidden="true" className="flex-none text-marca-acento" />
        {rotulo}<span className={puntos} aria-hidden="true" />
      </p>
      <Titulo className={Titulo === "h1" ? titulo1 : titulo2}>{children}</Titulo>
    </>
  );
}
