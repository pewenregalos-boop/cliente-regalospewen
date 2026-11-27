"use client";
import { useEffect, useRef, useState } from "react";
import { cargar, editar, formulario, nombres, pedir, singular, type Datos, type Edicion, type Registro, type Tipo } from "./modelo";
import FormularioRegistro from "./FormularioRegistro";
import MenuPanel from "./MenuPanel";
import { aviso as claseAviso, boton, fila, grupo } from "./estilos";
import { clasesBoton } from "../base/Boton/estilos";
import { texto as suave, titulo } from "../base/estilos";

function mensaje(e: unknown) { return e instanceof Error ? e.message : "No se pudo completar la operación."; }
export default function Panel() {
  const [datos, setDatos] = useState<Datos>();
  const [tipo, setTipo] = useState<Tipo>("categorias");
  const [edicion, setEdicion] = useState<Edicion>();
  const [baja, setBaja] = useState<Registro>();
  const [estado, setEstado] = useState("");
  const [error, setError] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const bloqueo = useRef(false);
  const aviso = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (error) aviso.current?.focus(); }, [error]);
  useEffect(() => {
    let activo = true;
    cargar().then(d => { if (activo) setDatos(d); }, e => { if (activo) setError(mensaje(e)); });
    return () => { activo = false; };
  }, []);
  async function ejecutar(accion: () => Promise<void>) {
    if (bloqueo.current) return;
    bloqueo.current = true; setOcupado(true); setError(""); setEstado("");
    try { await accion(); } catch (e) { setError(mensaje(e)); }
    finally { bloqueo.current = false; setOcupado(false); }
  }
  function abrir(r?: Registro) {
    if (!datos) return;
    setError(""); setEstado("");
    try { setEdicion(editar(r, datos.imagenes)); } catch (e) { setError(mensaje(e)); }
  }
  async function actualizar(texto: string) {
    setEdicion(undefined); setBaja(undefined); setEstado(texto); setDatos(undefined);
    setDatos(await cargar());
  }
  return <div>
    <MenuPanel actual={tipo} bloqueado={ocupado || !!edicion || !!baja}
      cambiar={seccion => { setTipo(seccion); setEstado(""); setError(""); }} />
    <h2 className={`${titulo} mb-[1.2rem] mt-[.8rem] text-[clamp(1.8rem,5vw,2.6rem)]`}>{edicion ? `${edicion.id ? "Editar" : "Crear"} ${singular[tipo]}` : nombres[tipo]}</h2>
    <p role="status" className={`[&:not(:empty)]:mb-4 [&:not(:empty)]:border-l-4 [&:not(:empty)]:border-marca-acento [&:not(:empty)]:bg-marca-superficie [&:not(:empty)]:px-4 [&:not(:empty)]:py-[.65rem] ${suave}`}>{estado || (!datos && !error ? "Cargando…" : "")}</p>
    {error && <p role="alert" className={claseAviso} ref={aviso} tabIndex={-1}>{error}</p>}
    {!datos && error && <button className={boton} onClick={() => ejecutar(async () => setDatos(await cargar()))}>Volver a cargar</button>}
    {datos && (edicion
      ? <FormularioRegistro tipo={tipo} valor={edicion} categorias={datos.categorias} ocupado={ocupado} cambiar={setEdicion}
          cancelar={() => { setEdicion(undefined); setError(""); }}
          guardar={() => ejecutar(async () => {
            await pedir(`${tipo}${edicion.id ? `/${edicion.id}` : ""}`, { method: edicion.id ? "PUT" : "POST", body: formulario(tipo, edicion) });
            await actualizar("Cambios guardados.");
          })} />
      : <>
        <button className={clasesBoton("principal")} disabled={ocupado || !!baja} onClick={() => abrir()}>Crear {singular[tipo]}</button>
        {!datos[tipo].length && <p className={suave}>No hay registros todavía.</p>}
        <ul className="registros list-none p-0">{datos[tipo].map(r => <li key={r.id} className={fila}>
          <strong>{r.titulo}</strong>{r.estado && <span> · {r.estado}</span>}
          {baja?.id === r.id ? <div>
            <p className={suave}>¿Borrar «{r.titulo}»? Esta acción no se puede deshacer.</p>
            <div className={grupo}>
              <button className={boton} disabled={ocupado} onClick={() => ejecutar(async () => {
                await pedir(`${tipo}/${r.id}`, { method: "DELETE" }); await actualizar("Registro borrado.");
              })}>Sí, borrar</button>
              <button className={boton} disabled={ocupado} onClick={() => { setBaja(undefined); setError(""); }}>No, conservar</button>
            </div>
          </div> : <div className={grupo}>
            <button className={boton} disabled={ocupado || !!baja} onClick={() => abrir(r)}>Editar</button>
            <button className={boton} disabled={ocupado || !!baja} onClick={() => { setBaja(r); setEstado(""); setError(""); }}>Borrar</button>
          </div>}
        </li>)}</ul>
      </>)}
  </div>;
}
