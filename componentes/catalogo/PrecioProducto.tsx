import type { ProductoCatalogo } from "../../modules/catalogo/schema";

const pesos = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" });

export default function PrecioProducto({ precio, estado }: Pick<ProductoCatalogo, "precio" | "estado">) {
  return <p className="text-marca-suave">{precio === null ? "Precio a cotizar" : pesos.format(precio)}{estado === "agotado" && " · Agotado"}</p>;
}
