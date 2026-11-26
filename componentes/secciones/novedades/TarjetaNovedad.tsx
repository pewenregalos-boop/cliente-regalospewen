import type { Novedad } from "../../../data/tienda";

const fechaCL = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" });

export default function TarjetaNovedad({ novedad: { titulo, imagen, fecha, descripcion } }: { novedad: Novedad }) {
  return (
    <article className="noticia">
      <img src={imagen} width="480" height="200" loading="lazy" alt="" />
      <div>
        <time dateTime={fecha}>{fechaCL.format(new Date(`${fecha}T12:00:00Z`))}</time>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </article>
  );
}
