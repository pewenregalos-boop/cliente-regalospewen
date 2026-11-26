import { detalle } from "../../../../../shared/admin";
import * as categorias from "../../../../../modules/categorias/service";
export const { GET, PUT, DELETE } = detalle(categorias, true);
