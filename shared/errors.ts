export class ErrorAplicacion extends Error {
  constructor(public readonly estado: number, mensaje: string) {
    super(mensaje);
  }
}

export function respuestaError(error: unknown) {
  if (error instanceof ErrorAplicacion) return Response.json({ error: error.message }, { status: error.estado });
  console.error("Operación fallida", error);
  return Response.json({ error: "No se pudo completar la operación." }, { status: 500 });
}
