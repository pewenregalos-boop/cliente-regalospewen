import Navegacion from "../componentes/Navegacion";
import PiePagina from "../componentes/secciones/PiePagina";
import Portada from "../componentes/secciones/Portada";
import QuienesSomos from "../componentes/secciones/QuienesSomos";
import Novedades from "../componentes/secciones/novedades/Novedades";
import CatalogoSinCompra from "../componentes/secciones/catalogo/CatalogoSinCompra";
import UbicacionHorarios from "../componentes/secciones/UbicacionHorarios";
import Contacto from "../componentes/secciones/contacto/Contacto";
import { horarios, secciones, tienda } from "../data/tienda";
import { contenidoInicio } from "../modules/inicio/service";
import { connection } from "next/server";

export default async function Inicio() {
  await connection();
  const { noticias, categorias, destacado } = await contenidoInicio();
  return (
    <>
      <Navegacion secciones={secciones} whatsapp={tienda.whatsapp} />
      <main id="contenido" tabIndex={-1}>
        <Portada whatsapp={tienda.whatsapp} noticia={noticias[0]?.titulo} producto={destacado?.titulo} />
        <QuienesSomos instagram={tienda.instagram} impresiones={tienda.impresiones} />
        <Novedades elementos={noticias} />
        <CatalogoSinCompra categorias={categorias} />
        <UbicacionHorarios calle={tienda.calle} mapa={tienda.mapa} horarios={horarios} />
        <Contacto tienda={tienda} />
      </main>
      <PiePagina tienda={tienda} />
    </>
  );
}
