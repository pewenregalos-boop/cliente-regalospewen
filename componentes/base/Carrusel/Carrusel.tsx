"use client";
import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { foco } from "../estilos";
import { useCarousel } from "./useCarousel";
import { usePausa } from "./usePausa";
import BarraTiempo from "./BarraTiempo";

export interface Diapositiva {
  id: string;
  contenido: ReactNode;
}

const control = `pointer-events-auto grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full border border-marca-borde bg-marca-fondo text-marca-acento hover:border-marca-acento ${foco}`;

/** "imagen": 5 s y controles debajo de las fotos. "relato": 8 s, controles encima y, en celular, flechas sobre la imagen. */
const formas = {
  imagen: { animacion: "animate-llenar-corto", flechas: "", abajo: true },
  relato: { animacion: "animate-llenar", flechas: "aspect-[4/3] tablet:bottom-0 tablet:aspect-auto", abajo: false },
};

export default function Carrusel({ nombre, diapositivas, forma = "imagen", className = "" }: {
  nombre: string; diapositivas: Diapositiva[]; forma?: keyof typeof formas; className?: string;
}) {
  const { activeIndex, previous, next, select, onKeyDown, swipeHandlers } = useCarousel(diapositivas.length);
  const { pausado, reducido, pausaHandlers } = usePausa();
  const unica = diapositivas.length < 2;
  const { abajo } = formas[forma];
  const anterior = (
    <button type="button" className={control} aria-label="Anterior" onClick={previous}>
      <ChevronLeft size={20} aria-hidden="true" />
    </button>
  );
  const siguiente = (
    <button type="button" className={control} aria-label="Siguiente" onClick={next}>
      <ChevronRight size={20} aria-hidden="true" />
    </button>
  );
  const barra = (posicion?: string) => (
    <BarraTiempo
      posicion={posicion}
      ids={diapositivas.map((d) => d.id)}
      activo={activeIndex}
      animacion={formas[forma].animacion}
      pausado={pausado}
      sinMovimiento={reducido || unica}
      alElegir={select}
      alTerminar={next}
    />
  );

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={nombre}
      tabIndex={0}
      onKeyDown={onKeyDown}
      {...pausaHandlers}
      className={`min-w-0 transition-transform duration-300 ease-out [-webkit-touch-callout:none] motion-reduce:transition-none [@media(pointer:coarse)]:select-none ${pausado && !reducido ? "scale-pausa" : ""} ${foco} ${className}`}
    >
      <div className="relative">
        <div {...swipeHandlers} className="grid touch-pan-y" aria-live={pausado || reducido ? "polite" : "off"}>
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
        {abajo ? (
          <div className="mt-3 flex items-center gap-3">
            {anterior}
            <div className="min-w-0 flex-1">{barra("flex gap-1.5")}</div>
            {siguiente}
          </div>
        ) : (
          <>
            <div className={`pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-3 ${formas[forma].flechas}`}>
              {anterior}
              {siguiente}
            </div>
            {barra()}
          </>
        )}
      </div>
    </div>
  );
}
