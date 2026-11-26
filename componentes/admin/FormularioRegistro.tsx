import type { Edicion, Registro, Tipo } from "./modelo";
import EditorFotos from "./EditorFotos";

type Props = { tipo: Tipo; valor: Edicion; categorias: Registro[]; ocupado: boolean; cambiar: (v: Edicion) => void; guardar: () => void; cancelar: () => void };
export default function FormularioRegistro({ tipo, valor: v, categorias, ocupado, cambiar, guardar, cancelar }: Props) {
  function campo(k: keyof Edicion, texto: string) { cambiar({ ...v, [k]: texto }); }
  return <form onSubmit={e => { e.preventDefault(); guardar(); }}>
    <fieldset disabled={ocupado} className="campos">
      <label>Título<input required value={v.titulo} onChange={e => campo("titulo", e.target.value)} /></label>
      <label>{tipo === "noticias" ? "Resumen para la lista de noticias" : "Descripción"}
        <textarea rows={3} value={v.descripcion} onChange={e => campo("descripcion", e.target.value)} />
      </label>
      {tipo === "noticias" && <>
        <label>Contenido completo<textarea rows={8} aria-describedby="ayuda-markdown" value={v.contenido} onChange={e => campo("contenido", e.target.value)} /></label>
        <p id="ayuda-markdown">Puedes escribir texto normal o usar Markdown: **negrita**, ## subtítulo y - para una lista. No necesitas usar HTML.</p>
      </>}
      {tipo === "productos" && <>
        <label>Categoría<select required value={v.categoria} onChange={e => campo("categoria", e.target.value)}>
          <option value="">Elige una categoría</option>{categorias.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select></label>
        {!categorias.length && <p>Primero crea una categoría para este producto.</p>}
        <label>Precio en pesos chilenos<input type="number" min={0} step={1} inputMode="numeric" placeholder="Déjalo vacío para cotizar" value={v.precio} onChange={e => campo("precio", e.target.value)} /></label>
      </>}
      {tipo !== "categorias" && <label>Estado<select value={v.estado} onChange={e => campo("estado", e.target.value)}>
        <option value="borrador">Borrador</option><option value="publicado">Publicado</option>
        {tipo === "productos" && <option value="agotado">Agotado</option>}
      </select></label>}
      <EditorFotos fotos={v.fotos} unica={tipo === "categorias"} cambiar={fotos => cambiar({ ...v, fotos })} />
      <div className="grupo"><button className="btn principal" disabled={ocupado}>{ocupado ? "Guardando…" : "Guardar"}</button>
        <button className="btn secundario" type="button" onClick={cancelar}>Cancelar</button></div>
    </fieldset>
  </form>;
}
