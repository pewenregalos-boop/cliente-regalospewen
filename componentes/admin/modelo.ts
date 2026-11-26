import type { Imagen } from "../../modules/imagenes/schema";

export const nombres = { categorias: "Categorías", productos: "Productos", noticias: "Noticias" } as const;
export const singular = { categorias: "categoría", productos: "producto", noticias: "noticia" } as const;
export type Tipo = keyof typeof nombres;
export type Registro = {
  id: number; titulo: string; descripcion: string; categoria_id?: number; precio?: number | null;
  estado?: string; contenido?: string; imagenes?: number[]; imagen_id?: number | null;
};
export type Datos = Record<Tipo, Registro[]> & { imagenes: Imagen[] };
export type Foto = { uid: string; clave?: string; archivo?: File; alt: string };
export type Edicion = {
  id?: number; titulo: string; descripcion: string; contenido: string; categoria: string;
  precio: string; estado: string; fotos: Foto[];
};

export function editar(r: Registro | undefined, imagenes: Imagen[]): Edicion {
  const ids = r?.imagenes ?? (r?.imagen_id ? [r.imagen_id] : []);
  return {
    id: r?.id, titulo: r?.titulo ?? "", descripcion: r?.descripcion ?? "", contenido: r?.contenido ?? "",
    categoria: String(r?.categoria_id ?? ""), precio: String(r?.precio ?? ""), estado: r?.estado ?? "borrador",
    fotos: ids.map(id => {
      const foto = imagenes.find(i => i.id === id);
      if (!foto) throw new Error("No se pudo cargar una foto. Actualiza la lista y vuelve a intentarlo.");
      return { uid: foto.clave, clave: foto.clave, alt: foto.alt };
    }),
  };
}
export function formulario(tipo: Tipo, e: Edicion) {
  const form = new FormData();
  const datos = { titulo: e.titulo, descripcion: e.descripcion,
    ...(tipo !== "categorias" && { estado: e.estado }),
    ...(tipo === "productos" && { categoria_id: Number(e.categoria), precio: e.precio === "" ? null : Number(e.precio) }),
    ...(tipo === "noticias" && { contenido: e.contenido }),
  };
  form.set("formulario", JSON.stringify({ datos, fotos: e.fotos.map(({ clave, alt }) => ({ clave, alt })) }));
  e.fotos.forEach(({ archivo }, i) => { if (archivo) form.set(`foto-${i}`, archivo); });
  return form;
}
export async function pedir(ruta: string, opciones?: RequestInit) {
  const r = await fetch(`/api/admin/${ruta}`, { cache: "no-store", ...opciones });
  if (!r.ok) {
    const mensaje = r.headers.get("content-type")?.includes("application/json") ? (await r.json() as { error?: string }).error : null;
    throw new Error(r.status === 403 ? "No tienes acceso al panel. Revisa tu sesión." : mensaje || "No se pudo completar la operación.");
  }
  return r;
}
export async function cargar(): Promise<Datos> {
  const [categorias, productos, noticias, imagenes] = await Promise.all(
    ["categorias", "productos", "noticias", "imagenes"].map(async ruta => (await pedir(ruta)).json()),
  );
  return { categorias, productos, noticias, imagenes } as Datos;
}
