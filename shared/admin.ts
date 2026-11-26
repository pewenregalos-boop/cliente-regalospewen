import { z } from "zod";
import { ErrorAplicacion, respuestaError } from "./errors";

export function validar<T>(schema: z.ZodType<T>, entrada: unknown) {
  const r = schema.safeParse(entrada);
  if (!r.success) throw new ErrorAplicacion(400, `Datos inválidos: ${r.error.issues.map(i => i.path.join(".") || "objeto").join(", ")}.`);
  return r.data;
}

async function cuerpo(request: Request): Promise<unknown> {
  try { return await request.json(); }
  catch { throw new ErrorAplicacion(400, "Se esperaba un cuerpo JSON."); }
}

type Contexto = { params: Promise<{ id: string }> };
async function id(ctx: Contexto) {
  const texto = (await ctx.params).id;
  if (!/^[1-9]\d*$/.test(texto) || !Number.isSafeInteger(Number(texto))) throw new ErrorAplicacion(400, "Identificador inválido.");
  return Number(texto);
}
async function responder(accion: () => Promise<unknown>, status = 200) {
  try {
    const data = await accion();
    return status === 204 ? new Response(null, { status }) : Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return respuestaError(error); }
}
export function coleccion(servicio: { listar(): Promise<unknown>; crear(datos: unknown): Promise<unknown> }) {
  return {
    GET: () => responder(servicio.listar),
    POST: (r: Request) => responder(async () => servicio.crear(await cuerpo(r)), 201),
  };
}
export function detalle(servicio: {
  obtener(id: number): Promise<unknown>;
  editar(id: number, datos: unknown): Promise<unknown>;
  borrar(id: number): Promise<void>;
}) {
  return {
    GET: (_: Request, ctx: Contexto) => responder(async () => servicio.obtener(await id(ctx))),
    PUT: (r: Request, ctx: Contexto) => responder(async () => servicio.editar(await id(ctx), await cuerpo(r))),
    DELETE: (_: Request, ctx: Contexto) => responder(async () => servicio.borrar(await id(ctx)), 204),
  };
}
