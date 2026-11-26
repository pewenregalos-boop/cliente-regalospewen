import { validar } from "../../shared/admin";
import { ErrorAplicacion } from "../../shared/errors";
import { conSlug } from "../../shared/slug";
import { limpiarDesvinculadas } from "../imagenes/service";
import { categoria } from "./schema";
import * as repo from "./repository";

export const listar = repo.listar;
const inexistente = () => new ErrorAplicacion(404, "Categoría no encontrada.");
export async function obtener(id: number) {
  const fila = await repo.buscar(id);
  if (!fila) throw inexistente();
  return fila;
}
export async function crear(entrada: unknown) {
  const d = validar(categoria, entrada);
  return conSlug(d.titulo, slug => repo.crear(d, slug));
}
export async function editar(id: number, entrada: unknown) {
  const d = validar(categoria, entrada);
  const resultado = await conSlug(d.titulo, slug => repo.cambiar(id, { datos: d, slug }));
  if (!resultado.fila) throw inexistente();
  await limpiarDesvinculadas(resultado.anterior);
  return resultado.fila;
}
export async function borrar(id: number) {
  let resultado;
  try { resultado = await repo.cambiar(id); }
  catch (e) {
    if (e instanceof Error && /FOREIGN KEY constraint failed/.test(e.message))
      throw new ErrorAplicacion(409, "No puedes borrar una categoría con productos. Muévelos o elimínalos primero.");
    throw e;
  }
  if (!resultado.fila) throw inexistente();
  await limpiarDesvinculadas(resultado.anterior);
}
