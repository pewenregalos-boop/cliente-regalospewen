import { repositorioGaleria } from "../imagenes/galeria/repository";
import type { DatosProducto } from "./schema";
type Fila = Omit<DatosProducto, "imagenes"> & { id: number; slug: string; fecha: string };
const campos = ["categoria_id", "titulo", "descripcion", "precio", "estado"] as const;
const repo = repositorioGaleria<Fila>("producto", campos);
export const { listar, buscar, quitar } = repo;
export const guardar = (id: number | null, d: DatosProducto, slug: string) =>
  repo.guardar(id, slug, campos.map(c => d[c]), d.imagenes);
