export function rutaCategoria(slug: string) {
  const valor = encodeURIComponent(slug);
  return slug === "busqueda" ? `/catalogo/busqueda?categoria=${valor}` : `/catalogo/${valor}`;
}

export const rutaProducto = (id: number) => `/catalogo/busqueda/detalle/${id}`;
