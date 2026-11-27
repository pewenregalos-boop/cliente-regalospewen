import type { Edicion, Registro, Tipo } from "./modelo";
import EditorFotos from "./EditorFotos";
import { grupo } from "./estilos";
import { clasesBoton } from "../base/Boton/estilos";
import { campo as control, etiqueta, formulario, texto as suave } from "../base/estilos";

type Props = { tipo: Tipo; valor: Edicion; categorias: Registro[]; ocupado: boolean; cambiar: (v: Edicion) => void; guardar: () => void; cancelar: () => void };
export default function FormularioRegistro({ tipo, valor: v, categorias, ocupado, cambiar, guardar, cancelar }: Props) {
  function campo(k: keyof Edicion, texto: string) { cambiar({ ...v, [k]: texto }); }
  return <form className={formulario} onSubmit={e => { e.preventDefault(); guardar(); }}>
    <fieldset disabled={ocupado} className="m-0 min-w-0 border-0 p-0">
      <label className={etiqueta}>Título<input className={control} required value={v.titulo} onChange={e => campo("titulo", e.target.value)} /></label>
      <label className={etiqueta}>{tipo === "noticias" ? "Resumen para la lista de noticias" : "Descripción"}
        <textarea className={`${control} resize-y`} rows={3} value={v.descripcion} onChange={e => campo("descripcion", e.target.value)} />
      </label>
      {tipo === "noticias" && <>
        <label className={etiqueta}>Contenido completo<textarea className={`${control} resize-y`} rows={8} aria-describedby="ayuda-markdown" value={v.contenido} onChange={e => campo("contenido", e.target.value)} /></label>
        <p id="ayuda-markdown" className={`mb-4 ${suave}`}>Puedes escribir texto normal o usar Markdown: **negrita**, ## subtítulo y - para una lista. No necesitas usar HTML.</p>
      </>}
      {tipo === "productos" && <>
        <label className={etiqueta}>Categoría<select className={control} required value={v.categoria} onChange={e => campo("categoria", e.target.value)}>
          <option value="">Elige una categoría</option>{categorias.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select></label>
        {!categorias.length && <p className={suave}>Primero crea una categoría para este producto.</p>}
        <label className={etiqueta}>Precio en pesos chilenos<input className={control} type="number" min={0} step={1} inputMode="numeric" placeholder="Déjalo vacío para cotizar" value={v.precio} onChange={e => campo("precio", e.target.value)} /></label>
      </>}
      {tipo !== "categorias" && <label className={etiqueta}>Estado<select className={control} value={v.estado} onChange={e => campo("estado", e.target.value)}>
        <option value="borrador">Borrador</option><option value="publicado">Publicado</option>
        {tipo === "productos" && <option value="agotado">Agotado</option>}
      </select></label>}
      <EditorFotos fotos={v.fotos} unica={tipo === "categorias"} cambiar={fotos => cambiar({ ...v, fotos })} />
      <div className={grupo}><button className={clasesBoton("principal")} disabled={ocupado}>{ocupado ? "Guardando…" : "Guardar"}</button>
        <button className={clasesBoton("secundario")} type="button" onClick={cancelar}>Cancelar</button></div>
    </fieldset>
  </form>;
}
