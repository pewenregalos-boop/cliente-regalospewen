import type { LucideIcon } from "lucide-react";

const linea = "h-0.5 flex-1 rounded-full from-marca-fucsia/10 to-marca-fucsia/80";

/** Línea que se desvanece en las puntas; con icono, lo muestra al centro en un círculo. Es solo adorno. */
export default function Divisor({ icono: Icono, className = "" }: { icono?: LucideIcon; className?: string }) {
  return (
    <div className={`flex items-center ${Icono ? "gap-3" : ""} ${className}`} aria-hidden="true">
      <span className={`bg-gradient-to-r ${linea}`} />
      {Icono && (
        <span className="grid h-12 w-12 flex-none place-items-center rounded-full border border-marca-fuerte bg-marca-fondo text-marca-acento shadow-activo">
          <Icono size={24} strokeWidth={1.5} />
        </span>
      )}
      <span className={`bg-gradient-to-l ${linea}`} />
    </div>
  );
}
