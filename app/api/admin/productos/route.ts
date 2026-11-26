import { coleccion } from "../../../../shared/admin";
import * as productos from "../../../../modules/productos/service";
export const { GET, POST } = coleccion(productos);
