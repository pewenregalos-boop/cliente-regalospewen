// Clases compartidas. Los colores y medidas viven en tailwind.config.ts.
export const foco =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-marca-acento";

const movimiento =
  "motion-safe:transition-[scale] motion-safe:duration-150 motion-safe:fine-pointer:enabled:hover:scale-[1.04] motion-safe:active:scale-[.97]";
const movimientoEnlace =
  "motion-safe:transition-[scale] motion-safe:duration-150 motion-safe:fine-pointer:hover:scale-[1.04] motion-safe:active:scale-[.97]";

export const presionable = { boton: movimiento, enlace: movimientoEnlace };

export const enlace = `underline underline-offset-[.3em] hover:text-marca-acento-hover ${foco}`;
export const enlaceIcono = `inline-flex w-fit items-center gap-[.45rem] text-marca-acento ${enlace} ${movimientoEnlace}`;
export const contenedor = "mx-auto w-contenido";
export const bloque = "py-8 tablet:py-[clamp(2rem,5vh,4rem)]";
export const rejillaDos =
  "grid max-w-5xl grid-cols-1 items-center gap-6 tablet:grid-cols-[1fr_1.1fr] tablet:gap-[clamp(1.5rem,4vw,4rem)]";

export const titulo = "font-serif font-normal leading-[1.08] [text-wrap:balance]";
export const titulo1 = `${titulo} my-5 text-[clamp(3.6rem,13vw,5.5rem)] tracking-[-.065em] tablet:text-[clamp(4.5rem,8vw,7.8rem)]`;
export const titulo2 = `${titulo} mb-[1.2rem] mt-[.8rem] text-[clamp(2.4rem,4.7vw,4.2rem)] tracking-[-.045em]`;
export const titulo3 = `${titulo} text-[1.65rem] tracking-[-.03em]`;
export const tituloPagina = `${titulo} my-5 text-[clamp(2.4rem,7vw,4.6rem)] tracking-[-.045em]`;
export const texto = "text-marca-suave";
export const lista = "m-0 grid list-none gap-5 p-0";

export const campo =
  `w-full rounded-lg border border-marca-control bg-marca-fondo p-3 text-marca-texto placeholder:text-marca-suave ${foco}`;
export const etiqueta = "mb-[.8rem] grid gap-[.35rem] font-semibold";
export const formulario =
  "rounded-xl border border-marca-borde bg-marca-superficie p-[clamp(1.25rem,3vw,2rem)]";

export const lamina =
  "relative isolate overflow-hidden rounded-[14px] border border-marca-borde bg-marca-superficie shadow-lamina";
export const laminaPie =
  "flex items-center justify-between border-t border-marca-borde pb-[.4rem] pt-3 text-[.88rem] font-medium tracking-[.015em] text-marca-suave";
export const puntos = "h-1.5 w-6 flex-none bg-puntos bg-[length:8px_6px] bg-left bg-repeat-x";

export const tarjeta = "flex flex-col overflow-hidden rounded-xl border border-marca-borde bg-marca-superficie";
export const tarjetaCuerpo = "flex flex-1 flex-col p-[1.35rem]";
export const rejillaTres = "grid grid-cols-1 gap-5 tablet:grid-cols-3";
