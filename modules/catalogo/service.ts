import { buscarCategoria, buscarProducto, listarProductos } from "./repository";
import type { ProductoCatalogo } from "./schema";

export { listarCategorias } from "./repository";

const normalizar = (texto: string) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function consultaCatalogo(q: string | string[] | undefined) {
  return typeof q === "string" ? q.slice(0, 100).trim() : "";
}

function filtrar(productos: ProductoCatalogo[], consulta: string) {
  if (!consulta) return productos;
  const palabras = normalizar(consulta).split(/\s+/);
  return productos.filter(p => {
    const texto = normalizar(`${p.titulo} ${p.descripcion} ${p.categoria}`);
    return palabras.every(palabra => texto.includes(palabra));
  });
}

export async function buscarEnCatalogo(consulta: string) {
  return filtrar(await listarProductos(), consulta);
}

export async function detalleCategoria(slug: string, consulta: string) {
  const categoria = await buscarCategoria(slug);
  if (!categoria) return null;
  return { categoria, productos: filtrar(await listarProductos(categoria.id), consulta), consulta };
}

export async function detalleProducto(id: string) {
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) return null;
  return buscarProducto(Number(id));
}
