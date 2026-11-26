import { coleccion } from "../../../../shared/admin";
import * as categorias from "../../../../modules/categorias/service";
export const { GET, POST } = coleccion(categorias, true);
