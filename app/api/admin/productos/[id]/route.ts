import { detalle } from "../../../../../shared/admin";
import * as productos from "../../../../../modules/productos/service";
export const { GET, PUT, DELETE } = detalle(productos);
