import { validar } from "../../shared/admin";
import { ErrorAplicacion } from "../../shared/errors";
import { conSlug } from "../../shared/slug";
import { completarCambio, completarBaja } from "../imagenes/galeria/service";
import * as repo from "./repository";
import { producto } from "./schema";

export const listar = repo.listar;
export async function obtener(id: number) {
  const fila = await repo.buscar(id);
  if (!fila) throw new ErrorAplicacion(404, "Producto no encontrado.");
  return fila;
}
async function guardar(id: number | null, entrada: unknown) {
  const d = validar(producto, entrada);
  return completarCambio(await conSlug(d.titulo, slug => repo.guardar(id, d, slug)));
}
export const crear = (d: unknown) => guardar(null, d);
export const editar = (id: number, d: unknown) => guardar(id, d);
export const borrar = async (id: number) => completarBaja(await repo.quitar(id));
