import Navegacion from "../componentes/Navegacion";
import PiePagina from "../componentes/secciones/PiePagina";
import Portada from "../componentes/secciones/Portada";
import QuienesSomos from "../componentes/secciones/QuienesSomos";
import Novedades from "../componentes/secciones/novedades/Novedades";
import CatalogoSinCompra from "../componentes/secciones/catalogo/CatalogoSinCompra";
import UbicacionHorarios from "../componentes/secciones/UbicacionHorarios";
import Contacto from "../componentes/secciones/contacto/Contacto";
import { entregas, fotosPortada, horarios, relatos, secciones, tienda } from "../data/tienda";
import { contenidoInicio } from "../modules/inicio/service";
import { connection } from "next/server";

export default async function Inicio() {
  await connection();
  const { noticias, categorias, destacado } = await contenidoInicio();
  return (
    <>
      <Navegacion secciones={secciones} whatsapp={tienda.whatsapp} />
      <main id="contenido" tabIndex={-1} className="flex-1 pt-header escritorio:ml-indice escritorio:grid escritorio:items-center escritorio:pt-0 [&:has(>section:target:not(#portada))>#portada]:hidden [&>section:not(#portada):not(:target)]:hidden">
        <Portada whatsapp={tienda.whatsapp} fotos={fotosPortada} noticia={noticias[0]?.titulo} producto={destacado?.titulo} />
        <QuienesSomos instagram={tienda.instagram} impresiones={tienda.impresiones} relatos={relatos} />
        <Novedades elementos={noticias} />
        <CatalogoSinCompra categorias={categorias} />
        <UbicacionHorarios entregas={entregas} horarios={horarios} />
        <Contacto tienda={tienda} />
      </main>
      <PiePagina tienda={tienda} />
    </>
  );
}
