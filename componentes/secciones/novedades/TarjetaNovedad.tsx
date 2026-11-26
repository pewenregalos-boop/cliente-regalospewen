import type { NoticiaInicio } from "../../../modules/inicio/repository";

const fechaCL = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" });

export default function TarjetaNovedad({ novedad: { titulo, clave, alt, fecha, descripcion } }: { novedad: NoticiaInicio }) {
  const dia = fecha.slice(0, 10);
  return (
    <article className="noticia">
      <img src={clave ? `/api/imagenes/${clave}` : "/papeleria.svg"} width="480" height="200" loading="lazy" alt={alt ?? ""} />
      <div>
        <time dateTime={dia}>{fechaCL.format(new Date(`${dia}T12:00:00Z`))}</time>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </article>
  );
}
