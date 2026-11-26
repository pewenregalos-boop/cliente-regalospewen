import { detalle } from "../../../../../shared/admin";
import * as noticias from "../../../../../modules/noticias/service";
export const { GET, PUT, DELETE } = detalle(noticias);
