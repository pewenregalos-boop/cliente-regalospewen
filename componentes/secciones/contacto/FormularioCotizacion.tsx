"use client";
import { useState, type SubmitEvent } from "react";
import { enviarCotizacion } from "../../../app/acciones/cotizar";
import Icono from "../../base/Icono";
import { clasesBoton } from "../../base/Boton/estilos";
import { campo, etiqueta, formulario, texto } from "../../base/estilos";

export default function FormularioCotizacion() {
  const [estado, setEstado] = useState("");
  const [enviando, setEnviando] = useState(false);
  async function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    const form = e.currentTarget;
    setEnviando(true); setEstado("Enviando consulta…");
    try {
      const resultado = await enviarCotizacion(new FormData(form));
      setEstado(resultado.texto);
      if (resultado.ok) form.reset();
    } catch { setEstado("No hubo conexión. Reintenta o usa el enlace de WhatsApp."); }
    finally { setEnviando(false); }
  }
  return <form onSubmit={enviar} className={formulario}>
    <label className={etiqueta}>Tu nombre<input className={campo} name="nombre" required maxLength={100} autoComplete="name" /></label>
    <label className={etiqueta}>Correo o teléfono<input className={campo} name="contacto" required maxLength={200} placeholder="¿Dónde te respondemos?" /></label>
    <label className="sr-only" aria-hidden="true">Sitio web<input name="web" autoComplete="off" tabIndex={-1} /></label>
    <label className={etiqueta}>Tu mensaje<textarea className={`${campo} resize-y`} name="mensaje" rows={4} required maxLength={2000} placeholder="Cuéntanos qué tienes en mente…" /></label>
    <button className={clasesBoton("principal")} disabled={enviando}><Icono nombre="enviar" />{enviando ? "Enviando…" : "Enviar cotización"}</button>
    <p role="status" className={`${texto} [&:not(:empty)]:mt-[.8rem]`}>{estado}</p>
  </form>;
}
