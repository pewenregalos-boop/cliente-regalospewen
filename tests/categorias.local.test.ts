import assert from "node:assert/strict";
import test from "node:test";
import { api } from "./crud-local.ts";

test("categorías: CRUD, slugs normalizados y repetidos", async () => {
  const sufijo = crypto.randomUUID();
  const datos = { titulo: `Piñón Ñandú ${sufijo}` };
  const a = await api("categorias", "POST", datos, 201);
  try {
    const b = await api("categorias", "POST", datos, 201);
    try {
      assert.equal(a.slug, `pinon-nandu-${sufijo}`);
      assert.equal(b.slug, `${a.slug}-2`);
      assert.deepEqual(await api(`categorias/${b.id}`), b);
      assert.ok((await api("categorias")).some((c: { id: number }) => c.id === a.id));
      assert.equal((await api(`categorias/${a.id}`, "PUT", { titulo: `Té ${sufijo}` })).slug, `te-${sufijo}`);
    } finally { await api(`categorias/${b.id}`, "DELETE", undefined, 204); }
  } finally { await api(`categorias/${a.id}`, "DELETE", undefined, 204); }
  await api(`categorias/${a.id}`, "GET", undefined, 404);
});
