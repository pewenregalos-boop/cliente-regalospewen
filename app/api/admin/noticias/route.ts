import { coleccion } from "../../../../shared/admin";
import * as noticias from "../../../../modules/noticias/service";
export const { GET, POST } = coleccion(noticias);
