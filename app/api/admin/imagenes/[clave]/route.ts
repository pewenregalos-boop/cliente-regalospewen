import { borrarImagen } from "../../../../../modules/imagenes/service";
import { respuestaError } from "../../../../../shared/errors";

export async function DELETE(_request: Request, ctx: RouteContext<"/api/admin/imagenes/[clave]">) {
  try {
    await borrarImagen((await ctx.params).clave);
    return new Response(null, { status: 204 });
  } catch (error) {
    return respuestaError(error);
  }
}
