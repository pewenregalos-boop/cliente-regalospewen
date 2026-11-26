import { listarImagenes, subirImagen } from "../../../../modules/imagenes/service";
import { ErrorAplicacion, respuestaError } from "../../../../shared/errors";

export async function GET() {
  try { return Response.json(await listarImagenes(), { headers: { "Cache-Control": "no-store" } }); }
  catch (error) { return respuestaError(error); }
}

export async function POST(request: Request) {
  try {
    let datos: FormData;
    try {
      datos = await request.formData();
    } catch {
      throw new ErrorAplicacion(400, "Envía un formulario multipart con el campo archivo.");
    }
    const imagen = await subirImagen(datos);
    return Response.json(imagen, { status: 201, headers: { Location: `/api/imagenes/${imagen.clave}` } });
  } catch (error) {
    return respuestaError(error);
  }
}
