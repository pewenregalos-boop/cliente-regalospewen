import { repositorioGaleria } from "../imagenes/galeria/repository";
import type { DatosNoticia } from "./schema";
type Fila = Omit<DatosNoticia, "imagenes"> & { id: number; slug: string; fecha: string };
const campos = ["titulo", "descripcion", "contenido", "estado"] as const;
const repo = repositorioGaleria<Fila>("noticia", campos);
export const { listar, buscar, quitar } = repo;
export const guardar = (id: number | null, d: DatosNoticia, slug: string) =>
  repo.guardar(id, slug, campos.map(c => d[c]), d.imagenes);
