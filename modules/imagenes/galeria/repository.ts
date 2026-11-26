import { bindings } from "../../../shared/cloudflare";

type Registro = { id: number; slug: string; fecha: string };
type SQLValue = string | number | null;
type Bindings = Awaited<ReturnType<typeof bindings>>;

// Los identificadores SQL provienen exclusivamente de los módulos, nunca de la petición.
export function repositorioGaleria<T extends Registro>(
  tabla: "producto" | "noticia", columnas: readonly (keyof T & string)[],
) {
  const enlace = `imagen_${tabla}`;
  const fk = `${tabla}_id`;
  const seleccion = `SELECT p.*, (SELECT json_group_array(imagen_id ORDER BY orden) FROM ${enlace}
    WHERE ${fk}=p.id) AS galeria FROM ${tabla} p`;
  type Fila = T & { galeria: string };
  function decodificar({ galeria, ...registro }: Fila) {
    const imagenes: number[] = JSON.parse(galeria);
    return { ...registro, imagenes };
  }
  function anteriores(db: Bindings["DB"], id: number) {
    return db.prepare(`SELECT i.clave FROM imagen i JOIN ${enlace} e ON e.imagen_id=i.id WHERE e.${fk}=?`).bind(id);
  }
  return {
    async listar() {
      const { DB } = await bindings();
      return (await DB.prepare(`${seleccion} ORDER BY p.id`).all<Fila>()).results.map(decodificar);
    },
    async buscar(id: number) {
      const { DB } = await bindings();
      const r = await DB.prepare(`${seleccion} WHERE p.id=?`).bind(id).first<Fila>();
      return r ? decodificar(r) : null;
    },
    async guardar(id: number | null, slug: string, valores: SQLValue[], imagenes: number[]) {
      const { DB } = await bindings();
      const campos = ["slug", ...columnas];
      const crear = id === null;
      const filtro = crear ? "slug=?" : "id=?";
      const valor = id ?? slug;
      const consultas = crear ? [] : [anteriores(DB, id)];
      consultas.push(crear
        ? DB.prepare(`INSERT INTO ${tabla}(${campos.join(",")}) VALUES(${campos.map(() => "?").join(",")})`).bind(slug, ...valores)
        : DB.prepare(`UPDATE ${tabla} SET ${campos.map(c => `${c}=?`).join(",")} WHERE id=?`).bind(slug, ...valores, id));
      if (!crear) consultas.push(DB.prepare(`DELETE FROM ${enlace} WHERE ${fk}=?`).bind(id));
      consultas.push(
        DB.prepare(`INSERT INTO ${enlace}(${fk},imagen_id,orden)
          SELECT p.id,j.value,j.key FROM ${tabla} p, json_each(?) j WHERE p.${filtro}`).bind(JSON.stringify(imagenes), valor),
        DB.prepare(`${seleccion} WHERE p.${filtro}`).bind(valor),
      );
      const r = await DB.batch<Fila & { clave: string }>(consultas);
      const fila = r[r.length - 1].results[0];
      return { fila: fila ? decodificar(fila) : null, anteriores: crear ? [] : r[0].results.map(i => i.clave) };
    },
    async quitar(id: number) {
      const { DB } = await bindings();
      const [prev, baja] = await DB.batch<{ clave: string }>([
        anteriores(DB, id), DB.prepare(`DELETE FROM ${tabla} WHERE id=?`).bind(id),
      ]);
      return { existe: baja.meta.changes > 0, anteriores: prev.results.map(i => i.clave) };
    },
  };
}
