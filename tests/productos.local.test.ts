import assert from "node:assert/strict";
import test from "node:test";
import { getPlatformProxy } from "wrangler";
import { api, comprobarImagen, subirImagenLocal } from "./crud-local.ts";

test("productos: CRUD, categoría protegida y ciclo de vida de galería", async () => {
  const proxy = await getPlatformProxy<Env>({ remoteBindings: false });
  const [compartida, quitar, borrar] = await Promise.all(Array.from({ length: 3 }, subirImagenLocal));
  const categoria = await api("categorias", "POST", { titulo: crypto.randomUUID(), imagen_id: compartida.id }, 201);
  const sufijo = crypto.randomUUID();
  const datos = { titulo: `Piñón ${sufijo}`, categoria_id: categoria.id, imagenes: [compartida.id, quitar.id, borrar.id] };
  try {
    const a = await api("productos", "POST", datos, 201);
    const b = await api("productos", "POST", { ...datos, imagenes: [] }, 201);
    assert.equal(a.slug, `pinon-${sufijo}`);
    assert.equal(b.slug, `${a.slug}-2`);
    assert.equal(a.estado, "borrador");
    assert.deepEqual((await api(`productos/${a.id}`)).imagenes, datos.imagenes);
    assert.ok((await api("productos")).some((p: { id: number }) => p.id === a.id));
    assert.match((await api(`categorias/${categoria.id}`, "DELETE", undefined, 409)).error, /categoría con productos/);
    const ed = await api(`productos/${a.id}`, "PUT", { ...datos, precio: 1500, estado: "agotado", imagenes: [borrar.id, compartida.id] });
    assert.equal(ed.precio, 1500);
    assert.deepEqual(ed.imagenes, [borrar.id, compartida.id]);
    await comprobarImagen(proxy.env, quitar.clave, false);
    await comprobarImagen(proxy.env, compartida.clave, true);
    await api(`productos/${a.id}`, "DELETE", undefined, 204);
    await api(`productos/${a.id}`, "GET", undefined, 404);
    await comprobarImagen(proxy.env, borrar.clave, false);
    await comprobarImagen(proxy.env, compartida.clave, true);
    await api(`productos/${b.id}`, "DELETE", undefined, 204);
    await api(`categorias/${categoria.id}`, "DELETE", undefined, 204);
    await comprobarImagen(proxy.env, compartida.clave, false);
  } finally { await proxy.dispose(); }
});
