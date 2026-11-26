"use client";
import { useEffect, useRef, useState } from "react";
import { cargar, editar, formulario, nombres, pedir, singular, type Datos, type Edicion, type Registro, type Tipo } from "./modelo";
import FormularioRegistro from "./FormularioRegistro";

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
    <div className="grupo" aria-label="Secciones de administración">{(Object.keys(nombres) as Tipo[]).map(t =>
      <button key={t} disabled={ocupado || !!edicion || !!baja} className={`btn ${t === tipo ? "principal" : "secundario"}`} aria-pressed={tipo === t}
        onClick={() => { setTipo(t); setEstado(""); setError(""); }}>{nombres[t]}</button>)}</div>
    <h2>{edicion ? `${edicion.id ? "Editar" : "Crear"} ${singular[tipo]}` : nombres[tipo]}</h2>
    <p role="status">{estado || (!datos && !error ? "Cargando…" : "")}</p>
    {error && <p role="alert" ref={aviso} tabIndex={-1}>{error}</p>}
    {!datos && error && <button onClick={() => ejecutar(async () => setDatos(await cargar()))}>Volver a cargar</button>}
    {datos && (edicion
      ? <FormularioRegistro tipo={tipo} valor={edicion} categorias={datos.categorias} ocupado={ocupado} cambiar={setEdicion}
          cancelar={() => { setEdicion(undefined); setError(""); }}
          guardar={() => ejecutar(async () => {
            await pedir(`${tipo}${edicion.id ? `/${edicion.id}` : ""}`, { method: edicion.id ? "PUT" : "POST", body: formulario(tipo, edicion) });
            await actualizar("Cambios guardados.");
          })} />
      : <>
        <button className="btn principal" disabled={ocupado || !!baja} onClick={() => abrir()}>Crear {singular[tipo]}</button>
        {!datos[tipo].length && <p>No hay registros todavía.</p>}
        <ul className="registros">{datos[tipo].map(r => <li key={r.id}>
          <strong>{r.titulo}</strong>{r.estado && <span> · {r.estado}</span>}
          {baja?.id === r.id ? <div>
            <p>¿Borrar «{r.titulo}»? Esta acción no se puede deshacer.</p>
            <div className="grupo">
              <button disabled={ocupado} onClick={() => ejecutar(async () => {
                await pedir(`${tipo}/${r.id}`, { method: "DELETE" }); await actualizar("Registro borrado.");
              })}>Sí, borrar</button>
              <button disabled={ocupado} onClick={() => { setBaja(undefined); setError(""); }}>No, conservar</button>
            </div>
          </div> : <div className="grupo">
            <button disabled={ocupado || !!baja} onClick={() => abrir(r)}>Editar</button>
            <button disabled={ocupado || !!baja} onClick={() => { setBaja(r); setEstado(""); setError(""); }}>Borrar</button>
          </div>}
        </li>)}</ul>
      </>)}
  </div>;
}
