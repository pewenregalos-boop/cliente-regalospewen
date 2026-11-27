import { useEffect, useRef } from "react";
import type { Foto } from "./modelo";
import { boton, fila, grupo } from "./estilos";
import { campo, etiqueta, texto } from "../base/estilos";

function Vista({ foto }: { foto: Foto }) {
  const imagen = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const elemento = imagen.current;
    if (!foto.archivo || !elemento) return;
    const temporal = URL.createObjectURL(foto.archivo);
    elemento.src = temporal;
    return () => URL.revokeObjectURL(temporal);
  }, [foto.archivo]);
  return <img ref={imagen} src={foto.clave ? `/api/imagenes/${foto.clave}` : undefined} width="96" height="96" alt={foto.alt} className="my-[.6rem] rounded-lg object-cover" />;
}

export default function EditorFotos({ fotos, unica, cambiar }: { fotos: Foto[]; unica: boolean; cambiar: (v: Foto[]) => void }) {
  function mover(i: number, posicion: number) {
    const lista = [...fotos];
    lista.splice(posicion, 0, ...lista.splice(i, 1));
    cambiar(lista);
  }
  return <fieldset className="my-4 min-w-0 rounded-lg border border-marca-borde p-4"><legend>Imágenes</legend>
    <p className={texto}>{unica ? "Puedes elegir una imagen de portada." : "La primera foto es la portada. Usa los botones para cambiar el orden."} JPG, PNG o WebP, hasta 3 MB por foto.</p>
    <ol className="list-none p-0">{fotos.map((f, i) => <li key={f.uid} className={fila}>
      <strong>{i === 0 ? "Portada" : `Foto ${i + 1}`}</strong><Vista foto={f} />
      <label className={etiqueta}>Texto alternativo de la foto {i + 1}
        <input className={campo} value={f.alt} maxLength={500} placeholder="Ej.: Tazón blanco con una araucaria verde" onChange={e => cambiar(fotos.map((v, n) => n === i ? { ...v, alt: e.target.value } : v))} />
      </label>
      <div className={grupo}>
        {i > 0 && <button className={boton} type="button" onClick={() => mover(i, 0)}>Usar como portada</button>}
        {i > 0 && <button className={boton} type="button" onClick={() => mover(i, i - 1)}>Subir</button>}
        {i < fotos.length - 1 && <button className={boton} type="button" onClick={() => mover(i, i + 1)}>Bajar</button>}
        <button className={boton} type="button" onClick={() => cambiar(fotos.filter(v => v.uid !== f.uid))}>Quitar foto</button>
      </div>
    </li>)}</ol>
    <label className={etiqueta}>{unica && fotos.length ? "Reemplazar foto" : "Añadir fotos"}
      <input className={campo} type="file" multiple={!unica} accept="image/jpeg,image/png,image/webp" onChange={e => {
        const nuevas = Array.from(e.target.files ?? [], archivo => ({ uid: crypto.randomUUID(), archivo, alt: "" }));
        if (nuevas.length) cambiar(unica ? nuevas.slice(0, 1) : [...fotos, ...nuevas]);
        e.target.value = "";
      }} />
    </label>
  </fieldset>;
}
