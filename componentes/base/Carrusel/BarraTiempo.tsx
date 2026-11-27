import { foco } from "../estilos";

export default function BarraTiempo({ ids, activo, pausado, sinMovimiento, alElegir, alTerminar }: {
  ids: string[]; activo: number; pausado: boolean; sinMovimiento: boolean;
  alElegir: (indice: number) => void; alTerminar: () => void;
}) {
  return (
    <div className="absolute inset-x-6 bottom-2 flex gap-1.5 tablet:inset-x-10">
      {ids.map((id, i) => {
        const enCurso = i === activo && !sinMovimiento;
        const lleno = i < activo || (i === activo && sinMovimiento);
        return (
          <button
            key={id}
            type="button"
            aria-label={`Ir a la diapositiva ${i + 1}`}
            aria-current={i === activo || undefined}
            onClick={() => alElegir(i)}
            className={`flex h-6 min-w-0 flex-1 cursor-pointer items-center rounded ${foco}`}
          >
            <span className="block h-2 w-full overflow-hidden rounded-full bg-marca-borde ring-1 ring-marca-fondo">
              <span
                onAnimationEnd={enCurso ? alTerminar : undefined}
                className={`block h-full w-full origin-left bg-marca-acento ${enCurso ? "animate-llenar" : lleno ? "scale-x-100" : "scale-x-0"} ${enCurso && pausado ? "[animation-play-state:paused]" : ""}`}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
