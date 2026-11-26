import { leerInicio, type ProductoInicio } from "./repository";

export async function contenidoInicio() {
  const { categorias, productos, noticias } = await leerInicio();
  const grupos = new Map<number, ProductoInicio[]>();
  for (const p of productos) {
    const grupo = grupos.get(p.categoria_id);
    if (grupo) grupo.push(p); else grupos.set(p.categoria_id, [p]);
  }
  return { noticias, categorias: categorias.map(c => ({ ...c, productos: grupos.get(c.id) ?? [] })), destacado: productos[0] };
}
