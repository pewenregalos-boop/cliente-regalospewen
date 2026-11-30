"use client";
import { House, Mail, Map, Megaphone, ShoppingBag, Sprout, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Credito from "./base/Credito";
import EnlaceExterno from "./base/EnlaceExterno";
import Icono from "./base/Icono";
import Logotipo from "./base/Logotipo";
import { foco, presionable } from "./base/estilos";
import type { Seccion } from "../data/tienda";

const barra = "h-0.5 w-5 rounded-sm bg-current motion-safe:transition duration-200";
const iconos: Record<string, LucideIcon> = {
  portada: House, "quienes-somos": Sprout, novedades: Megaphone,
  catalogo: ShoppingBag, ubicacion: Map, contacto: Mail,
};

export default function Navegacion({ secciones, whatsapp, enCatalogo = false }: {
  secciones: Seccion[]; whatsapp: string; enCatalogo?: boolean;
}) {
  const [activo, setActivo] = useState("portada");
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (enCatalogo) return;
    function actualizar() {
      const id = window.location.hash.slice(1);
      setActivo(secciones.some(([clave]) => clave === id) ? id : "portada");
      setAbierto(false);
    }
    actualizar();
    window.addEventListener("hashchange", actualizar);
    return () => window.removeEventListener("hashchange", actualizar);
  }, [enCatalogo, secciones]);
  const seccionActual = enCatalogo ? "catalogo" : activo;
  return <><a className={`fixed -top-20 left-4 z-[12] bg-marca-superficie p-[.6rem] underline focus:top-1 ${foco}`} href="#contenido" onClick={e => {
    e.preventDefault();
    document.getElementById("contenido")?.focus();
  }}>Saltar al contenido</a>
  <header className="fixed inset-x-0 top-0 z-10 border-b border-marca-fuerte bg-lateral escritorio:bottom-0 escritorio:right-auto escritorio:w-indice escritorio:overflow-y-auto escritorio:border-b-0 escritorio:border-r"
    onKeyDown={e => { if (abierto && e.key === "Escape") { setAbierto(false); boton.current?.focus(); } }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setAbierto(false); }}>
    <div className="mx-auto flex h-header w-[calc(100%-1rem)] items-center justify-between gap-[.45rem] font-menu estrecho:w-contenido tablet:gap-4 escritorio:h-auto escritorio:min-h-full escritorio:flex-col escritorio:items-stretch escritorio:gap-6 escritorio:py-8">
      <a className={`flex items-center gap-[.35rem] whitespace-nowrap no-underline tablet:gap-[.6rem] escritorio:flex-col ${foco}`} href={enCatalogo ? "/#portada" : "#portada"} onClick={() => setAbierto(false)}>
        <img className="h-[42px] w-[42px] escritorio:h-auto escritorio:w-logo" src="/marca.webp" srcSet="/marca.webp 96w, /sello.webp 512w" sizes="(width > 960px) clamp(128px, 11.5vw, 160px), 42px" width="42" height="42" alt="" />
        <Logotipo />
      </a>
      <button ref={boton} className={`order-1 grid h-11 w-11 cursor-pointer place-content-center gap-1 rounded-[10px] border border-marca-borde escritorio:hidden ${foco}`} aria-controls="menu" aria-expanded={abierto} aria-label={abierto ? "Cerrar menú" : "Abrir menú"} onClick={() => setAbierto(!abierto)}>
        <span aria-hidden="true" className={`${barra} ${abierto ? "translate-y-1.5 rotate-45" : ""}`} />
        <span aria-hidden="true" className={`${barra} ${abierto ? "opacity-0" : ""}`} />
        <span aria-hidden="true" className={`${barra} ${abierto ? "-translate-y-1.5 -rotate-45" : ""}`} />
      </button>
      <nav id="menu" aria-label="Secciones" className={`absolute inset-x-0 top-header grid max-h-[calc(100dvh-68px)] overflow-auto border-b border-marca-fuerte bg-lateral px-5 py-3 motion-safe:duration-[360ms] motion-safe:ease-[cubic-bezier(.33,0,.2,1)] motion-safe:[transition-property:transform,clip-path,visibility] escritorio:pointer-events-auto escritorio:visible escritorio:static escritorio:flex escritorio:max-h-none escritorio:translate-y-0 escritorio:flex-col escritorio:gap-[.3rem] escritorio:overflow-visible escritorio:border-0 escritorio:p-0 escritorio:transition-none escritorio:bg-none escritorio:[clip-path:none] ${abierto ? "visible translate-y-0 [clip-path:inset(0)]" : "pointer-events-none invisible -translate-y-full [clip-path:inset(100%_0_0)]"}`}>{secciones.map(([id, texto]) => {
        const IconoSeccion = iconos[id];
        return <a key={id} href={enCatalogo && id === "catalogo" ? "/catalogo" : `${enCatalogo ? "/" : ""}#${id}`}
          className={`group flex items-center gap-[.45rem] rounded-md border-l-[3px] border-transparent px-[.4rem] py-[.4rem] text-[.9375rem] escritorio:text-[.875rem] font-medium leading-[1.4] no-underline fine-pointer:hover:bg-marca-fondo/60 aria-[current]:border-marca-acento aria-[current]:bg-intenso aria-[current]:font-bold aria-[current]:text-marca-fondo aria-[current]:shadow-activo ${foco}`}
          aria-current={seccionActual === id ? "location" : undefined} onClick={() => setAbierto(false)}>
          {IconoSeccion && <span aria-hidden="true" className="grid h-7 w-7 flex-none place-content-center rounded-full bg-marca-fondo text-marca-acento shadow-activo motion-safe:transition-[rotate,scale] motion-safe:fine-pointer:group-hover:-rotate-12 motion-safe:fine-pointer:group-hover:scale-110"><IconoSeccion size={16} strokeWidth={1.8} /></span>}
          {texto}
        </a>;
      })}</nav>
      <EnlaceExterno className={`ml-auto inline-flex h-11 w-11 items-center justify-center gap-[.45rem] rounded-[20px] border border-marca-borde text-[.84rem] font-semibold no-underline hover:text-marca-acento-hover estrecho:h-auto estrecho:w-fit estrecho:p-[.45rem] tablet:px-[.8rem] escritorio:ml-0 escritorio:border-marca-suave escritorio:bg-marca-superficie escritorio:hover:border-marca-acento escritorio:hover:bg-marca-borde ${presionable.enlace} ${foco}`} href={whatsapp} aria-label="WhatsApp"><Icono nombre="chat" /><span className="hidden estrecho:inline">WhatsApp</span></EnlaceExterno>
      <Credito className="hidden escritorio:mt-auto escritorio:block escritorio:self-center" />
    </div>
  </header></>;
}
