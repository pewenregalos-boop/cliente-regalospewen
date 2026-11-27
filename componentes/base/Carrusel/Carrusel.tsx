"use client";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { foco } from "../estilos";
import { useCarousel } from "./useCarousel";
import BarraTiempo from "./BarraTiempo";

const consulta = "(prefers-reduced-motion: reduce)";
function suscribir(avisar: () => void) {
  const medio = window.matchMedia(consulta);
  medio.addEventListener("change", avisar);
  return () => medio.removeEventListener("change", avisar);
}

export interface Diapositiva {
  id: string;
  contenido: ReactNode;
}

const control = `grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-marca-borde bg-marca-fondo text-marca-acento hover:border-marca-acento ${foco}`;

/**
 * "puntos": controles bajo el contenido; avanza según `intervalo`.
 * "tiempo": tarjeta con flechas dentro y barra segmentada; la duración la fija `animate-llenar`.
 */
export default function Carrusel({ nombre, diapositivas, intervalo = 5000, variante = "puntos" }: {
  nombre: string; diapositivas: Diapositiva[]; intervalo?: number; variante?: "puntos" | "tiempo";
}) {
  const { activeIndex, previous, next, select, onKeyDown, swipeHandlers } = useCarousel(diapositivas.length);
  const [encima, setEncima] = useState(false);
  const [enfocado, setEnfocado] = useState(false);
  const reducido = useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches, () => false);
  const pausado = encima || enfocado;
  const unica = diapositivas.length < 2;
  const detenido = pausado || reducido || unica;
  const conTiempo = variante === "tiempo";

  useEffect(() => {
    if (detenido || conTiempo) return;
    const espera = window.setTimeout(next, intervalo);
    return () => window.clearTimeout(espera);
  }, [activeIndex, conTiempo, detenido, intervalo, next]);

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={nombre}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setEncima(true); }}
      onPointerLeave={() => setEncima(false)}
      onFocus={(e) => setEnfocado(e.target.matches(":focus-visible"))}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setEnfocado(false); }}
      className={`min-w-0 ${conTiempo ? "relative overflow-hidden rounded-tarjeta border border-marca-borde bg-marca-superficie" : "rounded-xl"} ${foco}`}
    >
      <div {...swipeHandlers} className="grid touch-pan-y" aria-live={detenido ? "polite" : "off"}>
        {diapositivas.map((d, i) => (
          <div
            key={d.id}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${diapositivas.length}`}
            inert={i !== activeIndex}
            className={`col-start-1 row-start-1 min-w-0 transition-opacity duration-500 motion-reduce:transition-none ${i === activeIndex ? "opacity-100" : "opacity-0"}`}
          >
            {d.contenido}
          </div>
        ))}
      </div>
      {conTiempo ? (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex aspect-[4/3] items-center justify-between px-3 tablet:bottom-0 tablet:aspect-auto">
            <button type="button" className={`${control} pointer-events-auto`} aria-label="Anterior" onClick={previous}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={`${control} pointer-events-auto`} aria-label="Siguiente" onClick={next}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
          <BarraTiempo
            ids={diapositivas.map((d) => d.id)}
            activo={activeIndex}
            pausado={pausado}
            sinMovimiento={reducido || unica}
            alElegir={select}
            alTerminar={next}
          />
        </>
      ) : (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button type="button" className={control} aria-label="Anterior" onClick={previous}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          {diapositivas.map((d, i) => (
            <button
              key={d.id}
              type="button"
              aria-label={`Ir a la diapositiva ${i + 1}`}
              aria-current={i === activeIndex || undefined}
              onClick={() => select(i)}
              className={`grid h-8 w-6 cursor-pointer place-items-center rounded ${foco}`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${i === activeIndex ? "bg-marca-acento" : "bg-marca-borde"}`} />
            </button>
          ))}
          <button type="button" className={control} aria-label="Siguiente" onClick={next}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
