"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type MouseEvent, type PointerEvent } from "react";

const consulta = "(prefers-reduced-motion: reduce)";
const esperaPresion = 200;
function suscribir(avisar: () => void) {
  const medio = window.matchMedia(consulta);
  medio.addEventListener("change", avisar);
  return () => medio.removeEventListener("change", avisar);
}

/** Pausa con el mouse encima, con foco de teclado o manteniendo el dedo apretado. */
export function usePausa() {
  const [encima, setEncima] = useState(false);
  const [enfocado, setEnfocado] = useState(false);
  const [apretado, setApretado] = useState(false);
  const espera = useRef<number | undefined>(undefined);
  const tactil = useRef(false);
  const reducido = useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches, () => false);

  useEffect(() => () => window.clearTimeout(espera.current), []);

  function soltar() {
    window.clearTimeout(espera.current);
    setApretado(false);
  }

  return {
    pausado: encima || enfocado || apretado,
    reducido,
    pausaHandlers: {
      onPointerEnter: (e: PointerEvent) => { if (e.pointerType === "mouse") setEncima(true); },
      onPointerLeave: () => { setEncima(false); soltar(); },
      onPointerDown: (e: PointerEvent) => {
        tactil.current = e.pointerType !== "mouse";
        // La espera evita que un toque breve cuente como pausa.
        if (tactil.current) espera.current = window.setTimeout(() => setApretado(true), esperaPresion);
      },
      onPointerUp: soltar,
      onPointerCancel: soltar,
      onContextMenu: (e: MouseEvent) => { if (tactil.current) e.preventDefault(); },
      onFocus: (e: FocusEvent) => setEnfocado(e.target.matches(":focus-visible")),
      onBlur: (e: FocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget)) setEnfocado(false); },
    },
  };
}
