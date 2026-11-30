import { foco, presionable } from "../estilos";

const base = `inline-flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border px-[1.05rem] py-[.78rem] text-center text-[.92rem] font-semibold leading-[1.35] no-underline disabled:cursor-default disabled:opacity-65 ${foco}`;

const variantes = {
  principal:
    "border-transparent bg-rosado text-marca-texto hover:bg-intenso hover:text-marca-fondo",
  secundario: "border-marca-acento text-marca-texto hover:text-marca-acento-hover",
  whatsapp:
    "border-transparent bg-rosado text-marca-texto hover:bg-intenso hover:text-marca-fondo escritorio:border-marca-suave escritorio:bg-marca-superficie escritorio:bg-none escritorio:hover:bg-none escritorio:hover:border-marca-acento escritorio:hover:bg-marca-borde escritorio:hover:text-marca-acento-hover",
};

export function clasesBoton(variante: keyof typeof variantes, adicionales = ""): string {
  return [base, presionable.boton, presionable.enlace, variantes[variante], adicionales].filter(Boolean).join(" ");
}
