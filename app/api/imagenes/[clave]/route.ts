import { verImagen } from "../../../../modules/imagenes/service";
import { respuestaError } from "../../../../shared/errors";

export async function GET(_request: Request, ctx: RouteContext<"/api/imagenes/[clave]">) {
  try {
    const { bytes, mime } = await verImagen((await ctx.params).clave);
    return new Response(bytes, { headers: { "Content-Type": mime, "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" } });
  } catch (error) {
    return respuestaError(error);
  }
}
