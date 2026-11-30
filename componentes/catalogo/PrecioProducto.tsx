import type { ProductoCatalogo } from "../../modules/catalogo/schema";

const pesos = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" });

export const formatearPrecio = (precio: ProductoCatalogo["precio"]) => precio === null ? "A cotizar" : pesos.format(precio);

export default function PrecioProducto({ precio, className = "" }: { precio: ProductoCatalogo["precio"]; className?: string }) {
  return <p className={className}>{precio === null ? "Precio a cotizar" : pesos.format(precio)}</p>;
}
