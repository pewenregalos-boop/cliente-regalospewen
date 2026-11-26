import Navegacion from "../componentes/Navegacion";
import PiePagina from "../componentes/secciones/PiePagina";
import Portada from "../componentes/secciones/Portada";
import QuienesSomos from "../componentes/secciones/QuienesSomos";
import Novedades from "../componentes/secciones/novedades/Novedades";
import CatalogoSinCompra from "../componentes/secciones/catalogo/CatalogoSinCompra";
import UbicacionHorarios from "../componentes/secciones/UbicacionHorarios";
import Contacto from "../componentes/secciones/contacto/Contacto";
import { categorias, horarios, novedades, secciones, tienda } from "../data/tienda";

export default function Inicio() {
  return (
    <>
      <Navegacion secciones={secciones} whatsapp={tienda.whatsapp} />
      <main id="contenido" tabIndex={-1}>
        <Portada whatsapp={tienda.whatsapp} />
        <QuienesSomos instagram={tienda.instagram} impresiones={tienda.impresiones} />
        <Novedades elementos={novedades} />
        <CatalogoSinCompra categorias={categorias} />
        <UbicacionHorarios calle={tienda.calle} mapa={tienda.mapa} horarios={horarios} />
        <Contacto tienda={tienda} />
      </main>
      <PiePagina tienda={tienda} />
    </>
  );
}
