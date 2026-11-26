import assert from "node:assert/strict";
import test from "node:test";
import { getPlatformProxy } from "wrangler";
import { api, comprobarImagen, subirImagenLocal } from "./crud-local.ts";

test("noticias: CRUD, Markdown literal e imágenes compartidas", async () => {
  const proxy = await getPlatformProxy<Env>({ remoteBindings: false });
  try {
    const [compartida, quitar, borrar] = await Promise.all(Array.from({ length: 3 }, subirImagenLocal));
    const sufijo = crypto.randomUUID();
    const contenido = "  # ¡Hola!  \r\n\r\n**Pewen** y <em>texto literal</em>\n";
    const datos = { titulo: `Año café ${sufijo}`, descripcion: "Resumen", contenido, imagenes: [quitar.id, compartida.id, borrar.id] };
    const a = await api("noticias", "POST", datos, 201);
    const b = await api("noticias", "POST", { titulo: datos.titulo, imagenes: [compartida.id] }, 201);
    assert.equal(a.slug, `ano-cafe-${sufijo}`);
    assert.equal(b.slug, `${a.slug}-2`);
    assert.equal(b.contenido, "");
    assert.equal(await proxy.env.DB.prepare("SELECT contenido FROM noticia WHERE id=?").bind(a.id).first("contenido"), contenido);
    assert.deepEqual(await api(`noticias/${a.id}`), a);
    assert.ok((await api("noticias")).some((n: { id: number }) => n.id === a.id));
    const ed = await api(`noticias/${a.id}`, "PUT", { ...datos, estado: "publicado", imagenes: [borrar.id, compartida.id] });
    assert.equal(ed.descripcion, "Resumen");
    assert.equal(ed.contenido, contenido);
    assert.equal(ed.estado, "publicado");
    await comprobarImagen(proxy.env, quitar.clave, false);
    await comprobarImagen(proxy.env, compartida.clave, true);
    await api(`noticias/${a.id}`, "DELETE", undefined, 204);
    await api(`noticias/${a.id}`, "GET", undefined, 404);
    await comprobarImagen(proxy.env, borrar.clave, false);
    await comprobarImagen(proxy.env, compartida.clave, true);
    await api(`noticias/${b.id}`, "DELETE", undefined, 204);
    await comprobarImagen(proxy.env, compartida.clave, false);
  } finally { await proxy.dispose(); }
});
