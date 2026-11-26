import { ErrorAplicacion } from "../../../shared/errors";
import { limpiarDesvinculadas } from "../service";

export async function completarCambio<T>(resultado: { fila: T | null; anteriores: string[] }) {
  if (!resultado.fila) throw new ErrorAplicacion(404, "Registro no encontrado.");
  await limpiarDesvinculadas(resultado.anteriores);
  return resultado.fila;
}
export async function completarBaja(resultado: { existe: boolean; anteriores: string[] }) {
  if (!resultado.existe) throw new ErrorAplicacion(404, "Registro no encontrado.");
  await limpiarDesvinculadas(resultado.anteriores);
}
